<template>
    <div class="container">
      <div class="signup-card">
        <div class="logo">
          <div class="logo-icon">M</div>
          <span>chat</span>
        </div>
  
        <form @submit.prevent="handleSignUp">
          <div class="form-group">
            <input
              v-model="form.name"
              type="text"
              class="form-input"
              placeholder="Name"
              required
            />
          </div>
  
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
              v-model="form.phone"
              type="tel"
              class="form-input"
              placeholder="Phone Number"
              required
            />
          </div>
  
          <button type="submit" class="btn-primary" :disabled="loading">
            {{ loading ? 'Signing Up...' : 'Sign Up' }}
          </button>
  
          <p v-if="error" class="error-message">{{ error }}</p>
        </form>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    data() {
      return {
        form: {
          name: '',
          email: '',
          phone: ''
        },
        loading: false,
        error: ''
      };
    },
  
    methods: {
      async handleSignUp() {
        this.loading = true;
        this.error = '';
  
        try {
          await this.$store.dispatch('register', this.form);
          
          // Emit user online status
          if (this.$socket) {
            this.$socket.emit('user:online', this.$store.state.auth.user.id);
          }
  
          this.$router.push('/chat');
        } catch (error) {
          this.error = error.error || 'Registration failed. Please try again.';
        } finally {
          this.loading = false;
        }
      }
    }
  };
  </script>