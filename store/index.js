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
      dispatch('chat/setCurrentUser', response.data.user.id, { root: true });
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // <CHANGE> Added login action
  async login({ commit, dispatch }, credentials) {
    try {
      const response = await this.$axios.post('/api/login', credentials);
      commit('SET_USER', response.data.user);
      dispatch('chat/setCurrentUser', response.data.user.id, { root: true });
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  setUser({ commit, dispatch }, user) {
    commit('SET_USER', user);
    dispatch('chat/setCurrentUser', user.id, { root: true });
  },

  // <CHANGE> Added logout action
  logout({ commit }) {
    commit('LOGOUT');
    commit('chat/SET_CURRENT_USER', null, { root: true });
    this.$router.push('/login');
  }
};