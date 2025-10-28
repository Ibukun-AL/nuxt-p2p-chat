export const state = () => ({
    auth: {
      user: null,
      isAuthenticated: false
    }
  });
  
  export const mutations = {
    SET_USER(state, user) {
      state.auth.user = user;
      state.auth.isAuthenticated = !!user;
    },
    
    LOGOUT(state) {
      state.auth.user = null;
      state.auth.isAuthenticated = false;
    }
  };
  
  export const actions = {
    async register({ commit, dispatch }, userData) {
      try {
        const response = await this.$axios.post('/api/register', userData);
        commit('SET_USER', response.data.user);
        
        // Set current user in chat store
        dispatch('chat/setCurrentUser', response.data.user.id, { root: true });
        
        return response.data;
      } catch (error) {
        throw error.response?.data || error;
      }
    },
  
    setUser({ commit, dispatch }, user) {
      commit('SET_USER', user);
      
      // Set current user in chat store
      dispatch('chat/setCurrentUser', user.id, { root: true });
    },
  
    logout({ commit }) {
      commit('LOGOUT');
    }
  };