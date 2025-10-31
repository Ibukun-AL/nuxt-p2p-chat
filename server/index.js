const express = require('express');
const http = require('http');
const socketIO = require('socket.io');
const low = require('lowdb');
const FileSync = require('lowdb/adapters/FileSync');
const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcrypt');

const app = express();
const server = http.createServer(app);
const io = socketIO(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
    credentials: true
  }
});

// Database setup
const adapter = new FileSync('db.json');
const db = low(adapter);

// Initialize database
db.defaults({ users: [], messages: [] }).write();

app.use(express.json());

app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    if (req.method === 'OPTIONS') {
      return res.sendStatus(200);
    }
    next();
  });

// User registration endpoint
app.post('/api/register', async (req, res) => {
  const { name, email, phone,password } = req.body;

  // Check if user already exists
  const existingUser = db.get('users')
    .find({ email })
    .value();

  if (existingUser) {
    return res.status(400).json({ error: 'User already exists' });
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  const user = {
    id: uuidv4(),
    name,
    email,
    phone,
    password: hashedPassword,
    online: false,
    createdAt: new Date().toISOString()
  };

  db.get('users').push(user).write();

  // Don't send password back
  const { password: _, ...userWithoutPassword } = user;
  res.json({ user: userWithoutPassword });
});

 

// Get all users
app.get('/api/users', (req, res) => {
  const users = db.get('users').value();
  res.json({ users });
});

// Search users
app.get('/api/users/search', (req, res) => {
  const { query } = req.query;
  const users = db.get('users')
    .filter(user => 
      user.email.includes(query) || 
      user.phone.includes(query) ||
      user.name.toLowerCase().includes(query.toLowerCase())
    )
    .value();
  res.json({ users });
});

app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;

  const user = db.get('users')
    .find({ email })
    .value();

  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const validPassword = await bcrypt.compare(password, user.password);

  if (!validPassword) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  // Don't send password back
  const { password: _, ...userWithoutPassword } = user;
  res.json({ user: userWithoutPassword });
});

app.put('/api/users/:userId', (req, res) => {
  const { userId } = req.params;
  const { name} = req.body;

  const user=db.get('users').find({ id: userId }).value();

  if(!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  db.get('users').find({ id: userId }).assign({ name }).write();

  const updatedUser = db.get('users').find({ id: userId }).value();

  res.json({ user: updatedUser });
});

// Socket.io connection handling
const onlineUsers = new Map();
const pendingMessages = new Map();

io.on('connection', (socket) => {
  console.log(' New client connected:', socket.id);

  // User comes online
  socket.on('user:online', (userId) => {
    console.log(' User online:', userId);
    onlineUsers.set(userId, socket.id);
    
    // Update user status in database
    db.get('users')
      .find({ id: userId })
      .assign({ online: true })
      .write();

    // Broadcast online status to all clients
    io.emit('user:status', { userId, online: true });

    // Send pending messages
    if (pendingMessages.has(userId)) {
      const messages = pendingMessages.get(userId);
      messages.forEach(msg => {
        socket.emit('message:receive', msg);
      });
      pendingMessages.delete(userId);
    }
  });

  // Send message
  socket.on('message:send', (data) => {
    const { from, to, message, timestamp } = data;
    console.log(' Message from', from, 'to', to);

    const messageData = {
      id: uuidv4(),
      from,
      to,
      message,
      timestamp,
      delivered: false
    };

    // Save message to database
    db.get('messages').push(messageData).write();

    // Check if recipient is online
    const recipientSocketId = onlineUsers.get(to);
    
    if (recipientSocketId) {
      // Send directly to recipient
      io.to(recipientSocketId).emit('message:receive', messageData);
      messageData.delivered = true;
      
      // Confirm delivery to sender
      socket.emit('message:delivered', { messageId: messageData.id });
    } else {
      // Store for later delivery
      if (!pendingMessages.has(to)) {
        pendingMessages.set(to, []);
      }
      pendingMessages.get(to).push(messageData);
    }
  });

  // Typing indicator
  socket.on('typing:start', (data) => {
    const recipientSocketId = onlineUsers.get(data.to);
    if (recipientSocketId) {
      io.to(recipientSocketId).emit('typing:status', {
        userId: data.from,
        typing: true
      });
    }
  });

  socket.on('typing:stop', (data) => {
    const recipientSocketId = onlineUsers.get(data.to);
    if (recipientSocketId) {
      io.to(recipientSocketId).emit('typing:status', {
        userId: data.from,
        typing: false
      });
    }
  });

  // User disconnects
  socket.on('disconnect', () => {
    console.log(' Client disconnected:', socket.id);
    
    // Find and update user status
    for (const [userId, socketId] of onlineUsers.entries()) {
      if (socketId === socket.id) {
        onlineUsers.delete(userId);
        
        db.get('users')
          .find({ id: userId })
          .assign({ online: false })
          .write();

        io.emit('user:status', { userId, online: false });
        break;
      }
    }
  });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(` Server running on port ${PORT}`);
});