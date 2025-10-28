<template>
    <div class="profile-panel">
      <button class="close-profile" @click="$emit('close')">×</button>
      
      <img
        :src="`https://ui-avatars.com/api/?name=${contact.name}&size=120`"
        :alt="contact.name"
        class="profile-avatar"
      />
  
      <div class="profile-name">{{ contact.name }}</div>
      <div class="profile-phone">{{ contact.phone }}</div>
      <div class="profile-email">{{ contact.email }}</div>
    </div>
  </template>
  
  <script>
  export default {
    props: {
      contact: {
        type: Object,
        required: true
      }
    }
  };
  </script>