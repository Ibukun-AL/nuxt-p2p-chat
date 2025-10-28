<template>
    <div class="chat-window">
      <div class="chat-header" @click="$emit('show-profile')">
        <div class="avatar">
          {{ getInitials(contact.name) }}
          <span v-if="contact.online" class="online-badge"></span>
        </div>
        <div class="chat-header-info">
          <div class="chat-header-name">{{ contact.name }}</div>
        </div>
      </div>
  
      <div ref="messagesContainer" class="messages-container">
        <div class="date-divider">Today</div>
  
        <div
          v-for="(message, index) in messages"
          :key="index"
          class="message"
          :class="{ sent: message.from === currentUserId }"
        >
          <div class="message-bubble">{{ message.message }}</div>
          <div class="message-time">{{ formatTime(message.timestamp) }}</div>
        </div>
  
        <div v-if="typing" class="message">
          <div class="message-bubble">typing...</div>
        </div>
      </div>
  
      <div class="message-input-container">
        <input
          v-model="messageText"
          type="text"
          class="message-input"
          placeholder="Message"
          @keyup.enter="sendMessage"
          @input="handleTyping"
        />
        <button class="send-button" @click="sendMessage">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
            <line x1="22" y1="2" x2="11" y2="13"></line>
            <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
          </svg>
        </button>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    props: {
      contact: {
        type: Object,
        required: true
      },
      messages: {
        type: Array,
        default: () => []
      },
      typing: {
        type: Boolean,
        default: false
      }
    },
  
    data() {
      return {
        messageText: '',
        typingTimeout: null
      };
    },
  
    computed: {
      currentUserId() {
        return this.$store.state.auth.user?.id;
      }
    },
  
    watch: {
      messages() {
        this.$nextTick(() => {
          this.scrollToBottom();
        });
      }
    },
  
    methods: {
      getInitials(name) {
        return name
          .split(' ')
          .map(n => n[0])
          .join('')
          .toUpperCase()
          .slice(0, 2);
      },
  
      formatTime(timestamp) {
        const date = new Date(timestamp);
        return date.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false
        });
      },
  
      sendMessage() {
        if (this.messageText.trim()) {
          this.$emit('send-message', this.messageText);
          this.messageText = '';
          
          // Stop typing indicator
          if (this.$socket) {
            this.$socket.emit('typing:stop', {
              from: this.currentUserId,
              to: this.contact.id
            });
          }
        }
      },
  
      handleTyping() {
        if (!this.$socket) return;
  
        // Send typing start
        this.$socket.emit('typing:start', {
          from: this.currentUserId,
          to: this.contact.id
        });
  
        // Clear existing timeout
        if (this.typingTimeout) {
          clearTimeout(this.typingTimeout);
        }
  
        // Set timeout to stop typing
        this.typingTimeout = setTimeout(() => {
          this.$socket.emit('typing:stop', {
            from: this.currentUserId,
            to: this.contact.id
          });
        }, 1000);
      },
  
      scrollToBottom() {
        const container = this.$refs.messagesContainer;
        if (container) {
          container.scrollTop = container.scrollHeight;
        }
      }
    }
  };
  </script>