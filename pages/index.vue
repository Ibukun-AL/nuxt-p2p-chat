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

        <!-- <CHANGE> Added password field -->
        <div class="form-group">
          <input
            v-model="form.password"
            type="password"
            class="form-input"
            placeholder="Password"
            required
            minlength="6"
          />
        </div>

        <button type="submit" class="btn-primary" :disabled="loading">
          {{ loading ? 'Signing Up...' : 'Sign Up' }}
        </button>

        <p v-if="error" class="error-message">{{ error }}</p>
      </form>

      <!-- <CHANGE> Added login link -->
      <p style="text-align: center; margin-top: 1rem; color: #666; font-size: 0.9rem;">
        Already have an account? 
        <a href="/login" style="color: #5B7FA6; text-decoration: none;">Login</a>
      </p>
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
        phone: '',
        password: ''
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