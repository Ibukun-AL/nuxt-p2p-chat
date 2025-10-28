import io from 'socket.io-client';

export default ({ store }, inject) => {
  const socket = io('http://172.20.10.6:3001'); // Use your network IP

  socket.on('connect', () => {
    console.log('[v0] Socket connected');
    const user = store.state.auth.user;
    if (user) {
      socket.emit('user:online', user.id);
      console.log('[v0] User online emitted:', user.id);
    }
  });

  socket.on('message:receive', (message) => {
    console.log('[v0] Message received from socket:', message);
    store.commit('chat/ADD_MESSAGE', message);
  });

  socket.on('user:status', ({ userId, online }) => {
    console.log('[v0] User status received:', userId, online);
    store.commit('chat/UPDATE_USER_STATUS', { userId, online });
  });

  socket.on('typing:status', ({ userId, typing }) => {
    store.commit('chat/SET_TYPING', { userId, typing });
  });

  inject('socket', socket);
};