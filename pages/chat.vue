<template>
    <div class="container">
      <div class="chat-layout" :class="{ 'with-profile': showProfile }">
        <ChatSidebar
          :contacts="contacts"
          :active-chat="activeChat"
          @select-contact="handleSelectContact"
          @search="handleSearch"
        />
  
        <ChatWindow
          v-if="activeChat"
          :contact="activeChat"
          :messages="currentMessages"
          :typing="isTyping"
          @send-message="handleSendMessage"
          @show-profile="showProfile = true"
        />
  
        <div v-else class="chat-window">
          <div style="display: flex; align-items: center; justify-content: center; height: 100%; color: #999;">
            Select a contact to start chatting
          </div>
        </div>
  
        <ChatProfile
          v-if="showProfile && activeChat"
          :contact="activeChat"
          @close="showProfile = false"
        />
      </div>
    </div>
  </template>
  
  <script>
  import ChatSidebar from '@/components/ChatSidebar.vue';
  import ChatWindow from '@/components/ChatWindow.vue';
  import ChatProfile from '@/components/ChatProfile.vue';
  
  export default {
    components: {
      ChatSidebar,
      ChatWindow,
      ChatProfile
    },
  
    data() {
      return {
        showProfile: false
      };
    },
  
    computed: {
      contacts() {
        return this.$store.state.chat.contacts.filter(
          c => c.id !== this.$store.state.auth.user?.id
        );
      },
  
      activeChat() {
        return this.$store.state.chat.activeChat;
      },
  
      currentMessages() {
        if (!this.activeChat) return [];
        return this.$store.state.chat.messages[this.activeChat.id] || [];
      },
  
      isTyping() {
        if (!this.activeChat) return false;
        return this.$store.state.chat.typingUsers[this.activeChat.id] || false;
      }
    },
  
    mounted() {
      if (!this.$store.state.auth.isAuthenticated) {
        this.$router.push('/');
        return;
      }
  
      // Set current user ID in chat store
      const currentUser = this.$store.state.auth.user;
      if (currentUser) {
        this.$store.dispatch('chat/setCurrentUser', currentUser.id);
      }
  
      this.$store.dispatch('chat/fetchContacts');
    },
  
    methods: {
      handleSelectContact(contact) {
        this.$store.dispatch('chat/setActiveChat', contact);
        this.showProfile = false;
      },
  
      handleSendMessage(message) {
        if (!this.activeChat) return;
  
        this.$store.dispatch('chat/sendMessage', {
          to: this.activeChat.id,
          message
        });
      },
  
      async handleSearch(query) {
        if (query.trim()) {
          await this.$store.dispatch('chat/searchUsers', query);
        } else {
          await this.$store.dispatch('chat/fetchContacts');
        }
      }
    }
  };
  </script>