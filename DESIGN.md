# Design Document

## Architecture

**Client-Server Model:** Nuxt 2 frontend + Node.js backend with REST API and WebSocket (Socket.io)

**State Management:** Vuex stores for auth and chat data

**Data Flow:** User Action → Vuex → Socket.io → Server → Broadcast → Vuex → UI

## Key Design Choices

### Database: LowDB
- JSON file-based, zero config, easy debugging
- Trade-off: Not production-ready (use PostgreSQL/MongoDB for scale)

### Message Storage
Messages keyed by chat partner ID:
\`\`\`javascript
state.messages = {
  'user-id-1': [messages...],
  'user-id-2': [messages...]
}
\`\`\`

### Vue Reactivity
Create new object references instead of mutating nested properties:
\`\`\`javascript
const newMessages = { ...state.messages };
newMessages[id] = [...newMessages[id], message];
state.messages = newMessages;
\`\`\`

### CORS
Wildcard (`*`) in development for cross-device testing. Must restrict in production.

## Assumptions

- Single device per user
- Temporary message storage
- No encryption or authentication
- Small user base (no pagination)
- Trusted development environment

## Future Enhancements

**Security:** Password auth, JWT, encryption, rate limiting

**Features:** File sharing, read receipts, group chat, search

**Infrastructure:** Production DB, Redis, horizontal scaling, monitoring

**UX:** Edit/delete messages, emoji reactions, voice/video calls, dark mode
