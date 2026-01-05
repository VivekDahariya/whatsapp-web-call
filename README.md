#whatsapp-web-call

This is a personal project to bridge WhatsApp Cloud API calls to a custom web interface. 

### The Problem
WhatsApp's Business API doesn't give you a "phone" to answer calls; it gives you a technical WebRTC handshake (SDP). This project is my attempt to build a custom "handset" in the browser to handle these calls directly.

### Current Status: Phase 1 (Re-architecting)
I'm currently stripping out old logic to focus on a raw WebRTC implementation. 

**What I'm building:**
1. **Signaling Relay:** A Node.js backend to catch the 'offering' webhook from Meta.
2. **The Handshake:** Converting Meta's SDP format into something the browser's `RTCPeerConnection` can understand.
3. **The Web Dialer:** A simple, no-frills HTML interface to accept/reject calls.

### Tech Stack (Planned)
- Node.js / Express
- Socket.io (for real-time "Phone Ringing" alerts)
- WebRTC API (Native Browser)
- WhatsApp Cloud API

---
*Note: This is a Work-In-Progress. If you're looking at this, I'm likely mid-refactor.*