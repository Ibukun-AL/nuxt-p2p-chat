<template>
    <div class="container">
      <div class="settings-card">
        <div class="settings-header">
          <button class="back-button" @click="$router.push('/chat')">
            ← Back
          </button>
          <h1>Settings</h1>
        </div>
  
        <form @submit.prevent="handleUpdateName">
          <div class="form-group">
            <label for="name">Name</label>
            <input
              id="name"
              v-model="form.name"
              type="text"
              class="form-input"
              placeholder="Enter your name"
              required
            />
          </div>
  
          <button type="submit" class="btn-primary" :disabled="loading">
            {{ loading ? 'Saving...' : 'Save Changes' }}
          </button>
  
          <p v-if="success" class="success-message">Name updated successfully!</p>
          <p v-if="error" class="error-message">{{ error }}</p>
        </form>
  
        <!-- <CHANGE> Added logout button -->
        <button class="btn-logout" @click="handleLogout">
          Logout
        </button>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    data() {
      return {
        form: {
          name: ''
        },
        loading: false,
        success: false,
        error: ''
      };
    },
  
    mounted() {
      if (!this.$store.state.auth.isAuthenticated) {
        this.$router.push('/');
        return;
      }
  
      this.form.name = this.$store.state.auth.user.name;
    },
  
    methods: {
      async handleUpdateName() {
        this.loading = true;
        this.error = '';
        this.success = false;
  
        try {
          const userId = this.$store.state.auth.user.id;
          const response = await this.$axios.put(`/api/users/${userId}`, {
            name: this.form.name
          });
  
          this.$store.commit('SET_USER', response.data.user);
          this.success = true;
          setTimeout(() => {
            this.success = false;
          }, 3000);
        } catch (error) {
          this.error = error.response?.data?.error || 'Failed to update name';
        } finally {
          this.loading = false;
        }
      },
  
      // <CHANGE> Added logout handler
      handleLogout() {
        if (this.$socket) {
          this.$socket.disconnect();
        }
        this.$store.dispatch('logout');
      }
    }
  };
  </script>