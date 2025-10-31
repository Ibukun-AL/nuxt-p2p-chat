<template>
    <div class="container">
      <div class="signup-card">
        <div class="logo">
          <div class="logo-icon">M</div>
          <span>chat</span>
        </div>
  
        <form @submit.prevent="handleLogin">
          <div class="form-group">
            <input
              v-model="form.email"
              type="email"
              class="form-input"
              placeholder="Email"
              required
            />
          </div>
  
          <div class="form-group">
            <input
              v-model="form.password"
              type="password"
              class="form-input"
              placeholder="Password"
              required
            />
          </div>
  
          <button type="submit" class="btn-primary" :disabled="loading">
            {{ loading ? 'Logging In...' : 'Login' }}
          </button>
  
          <p v-if="error" class="error-message">{{ error }}</p>
        </form>
  
        <p style="text-align: center; margin-top: 1rem; color: #666; font-size: 0.9rem;">
          Don't have an account? 
          <a href="/" style="color: #5B7FA6; text-decoration: none;">Sign Up</a>
        </p>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    data() {
      return {
        form: {
          email: '',
          password: ''
        },
        loading: false,
        error: ''
      };
    },
  
    methods: {
      async handleLogin() {
        this.loading = true;
        this.error = '';
  
        try {
          await this.$store.dispatch('login', this.form);
          
          if (this.$socket) {
            this.$socket.emit('user:online', this.$store.state.auth.user.id);
          }
  
          this.$router.push('/chat');
        } catch (error) {
          this.error = error.error || 'Invalid email or password';
        } finally {
          this.loading = false;
        }
      }
    }
  };
  </script>