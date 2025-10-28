export const state = () => ({
    contacts: [],
    messages: {},
    activeChat: null,
    typingUsers: {},
    currentUserId: null // Store current user ID here
  });
  
  export const mutations = {
    SET_CURRENT_USER(state, userId) {
      state.currentUserId = userId;
    },
  
    SET_CONTACTS(state, contacts) {
      state.contacts = contacts;
    },
  
    ADD_MESSAGE(state, message) {
        // Determine the chat partner (the other person in the conversation)
        const chatPartnerId = message.from === state.currentUserId ? message.to : message.from;
        
        console.log(' ADD_MESSAGE - Current User:', state.currentUserId);
        console.log(' ADD_MESSAGE - Chat Partner:', chatPartnerId);
        console.log(' ADD_MESSAGE - Message:', message);
        
        // Initialize messages array for this chat if it doesn't exist
        if (!state.messages[chatPartnerId]) {
          // Use Vue.set to ensure reactivity
          this._vm.$set(state.messages, chatPartnerId, []);
        }
        
        // Create a new array with the new message to trigger reactivity
        const updatedMessages = [...state.messages[chatPartnerId], message];
        this._vm.$set(state.messages, chatPartnerId, updatedMessages);
        
        console.log(' Messages for', chatPartnerId, ':', state.messages[chatPartnerId]);
      },
  
    SET_ACTIVE_CHAT(state, user) {
      state.activeChat = user;
      console.log(' Active chat set to:', user);
    },
  
    UPDATE_USER_STATUS(state, { userId, online }) {
      const contact = state.contacts.find(c => c.id === userId);
      if (contact) {
        contact.online = online;
        console.log(' User status updated:', userId, 'online:', online);
      }
    },
  
    SET_TYPING(state, { userId, typing }) {
      if (typing) {
        state.typingUsers[userId] = true;
      } else {
        delete state.typingUsers[userId];
      }
    }
  };
  
  export const actions = {
    async fetchContacts({ commit }) {
      try {
        const response = await this.$axios.get('/api/users');
        commit('SET_CONTACTS', response.data.users);
        console.log(' Contacts fetched:', response.data.users.length);
      } catch (error) {
        console.error(' Error fetching contacts:', error);
      }
    },
  
    async searchUsers({ commit }, query) {
      try {
        const response = await this.$axios.get(`/api/users/search?query=${query}`);
        commit('SET_CONTACTS', response.data.users);
      } catch (error) {
        console.error(' Error searching users:', error);
      }
    },
  
    sendMessage({ commit, rootState }, { to, message }) {
      const messageData = {
        from: rootState.auth.user.id,
        to,
        message,
        timestamp: new Date().toISOString()
      };
  
      console.log(' Sending message:', messageData);
      
      // Emit to socket
      this.$socket.emit('message:send', messageData);
      
      // Add to local store immediately
      commit('ADD_MESSAGE', messageData);
    },
  
    setActiveChat({ commit }, user) {
      commit('SET_ACTIVE_CHAT', user);
    },
  
    setCurrentUser({ commit }, userId) {
      commit('SET_CURRENT_USER', userId);
    }
  };