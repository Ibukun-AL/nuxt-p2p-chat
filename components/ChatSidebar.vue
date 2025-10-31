<template>
    <div class="chat-sidebar">
      <div class="sidebar-header">
        <div class="logo" style="margin-bottom: 1rem;">
          <div class="logo-icon" style="width: 32px; height: 32px; font-size: 1rem;">M</div>
          <span>chat</span>
        </div>
        <input
          type="text"
          class="search-box"
          placeholder="Search"
          @input="handleSearch"
        />
      </div>
  
      <div class="contacts-list">
        <div
          v-for="contact in contacts"
          :key="contact.id"
          class="contact-item"
          :class="{ active: activeChat?.id === contact.id }"
          @click="$emit('select-contact', contact)"
        >
          <div class="avatar">
            {{ getInitials(contact.name) }}
            <span v-if="contact.online" class="online-badge"></span>
          </div>
  
          <div class="contact-info">
            <div class="contact-name">{{ contact.name }}</div>
            <div class="contact-message">{{ contact.email }}</div>
          </div>
  
          <div class="contact-time">
            {{ contact.online ? 'Online' : 'Offline' }}
          </div>
          
        </div>
      </div>
      <div class="sidebar-footer">
        <button class="settings-button" @click="$router.push('/settings')">
          settings
        </button>

      </div>
    </div>
  </template>
  
  <script>
  export default {
    props: {
      contacts: {
        type: Array,
        default: () => []
      },
      activeChat: {
        type: Object,
        default: null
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
  
      handleSearch(event) {
        this.$emit('search', event.target.value);
      }
    }
  };
  </script>