# Nuxt 2 P2P Chat Application (Mchat)

Real-time peer-to-peer chat with WebSocket messaging, user authentication, and modern UI.

## Features

- Real-time messaging via Socket.io
- User registration (name, email, phone)
- Online status & typing indicators
- Offline message queue
- User search & profile view
- Responsive design

## Tech Stack

**Frontend:** Nuxt 2, Vue.js, Socket.io Client, Vuex, Axios  
**Backend:** Node.js, Express, Socket.io, LowDB, UUID

## Installation

\`\`\`bash
# Install dependencies
npm install nuxt@^2.17.3 socket.io@^4.7.2 socket.io-client@^4.7.2 express@^4.18.2 lowdb@^1.0.0 uuid@^9.0.1 @nuxtjs/axios@^5.13.6 concurrently@^8.2.2

# Run both servers
npm run dev:all
\`\`\`

## Usage

1. Open `http://localhost:3000`
2. Sign up with name, email, and phone
3. Search for users and start chatting

## Project Structure

\`\`\`
nuxt-p2p-chat/
├── server/index.js          # Backend server
├── pages/
│   ├── index.vue           # Sign up
│   └── chat.vue            # Chat interface
├── components/
│   ├── ChatSidebar.vue
│   ├── ChatWindow.vue
│   └── ChatProfile.vue
├── store/
│   ├── index.js            # Auth store
│   └── chat.js             # Chat store
├── plugins/socket.client.js
└── assets/css/main.css
\`\`\`

## Configuration

**Ports:**
- Frontend: `3000`
- Backend: `3001`

**Network Access:** Update `plugins/socket.client.js` and `nuxt.config.js` with your IP address.

## Troubleshooting

**CORS Errors:** Set `origin: "*"` in `server/index.js` CORS config

**Messages Not Displaying:** 
\`\`\`bash
Remove-Item -Recurse -Force .nuxt  # PowerShell
npm run dev:all
\`\`\`

**Port In Use:**
\`\`\`bash
# Windows PowerShell
netstat -ano | findstr :3000
taskkill /PID <PID> /F
\`\`\`

**Reset Database:** Delete `db.json` and restart server

## Security Notes

⚠️ **Development only** - No password auth, encryption, or rate limiting. Add these for production.

## Dependencies

- nuxt@^2.17.3
- socket.io@^4.7.2
- socket.io-client@^4.7.2
- express@^4.18.2
- lowdb@^1.0.0
- uuid@^9.0.1
- @nuxtjs/axios@^5.13.6
- concurrently@^8.2.2

---

**Version:** 1.0.0
