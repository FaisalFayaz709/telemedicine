import { io } from 'socket.io-client';

const SOCKET_URL = 'http://localhost:5000';

class SocketService {
  constructor() {
    this.socket = null;
    this.callbacks = new Map();
  }

  connect() {
    if (!this.socket) {
      this.socket = io(SOCKET_URL, {
        auth: {
          token: localStorage.getItem('token'),
        },
      });

      this.socket.on('connect', () => {
        console.log('Connected to WebSocket server');
      });

      this.socket.on('disconnect', () => {
        console.log('Disconnected from WebSocket server');
      });

      this.socket.on('error', (error) => {
        console.error('WebSocket error:', error);
      });
    }
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  joinRoom(roomId) {
    if (this.socket) {
      this.socket.emit('join-room', roomId);
    }
  }

  leaveRoom(roomId) {
    if (this.socket) {
      this.socket.emit('leave-room', roomId);
    }
  }

  onUserJoined(callback) {
    if (this.socket) {
      this.socket.on('user-joined', callback);
      this.callbacks.set('user-joined', callback);
    }
  }

  onUserLeft(callback) {
    if (this.socket) {
      this.socket.on('user-left', callback);
      this.callbacks.set('user-left', callback);
    }
  }

  onSignal(callback) {
    if (this.socket) {
      this.socket.on('signal', callback);
      this.callbacks.set('signal', callback);
    }
  }

  sendSignal(userId, signal) {
    if (this.socket) {
      this.socket.emit('signal', { userId, signal });
    }
  }

  removeAllListeners() {
    if (this.socket) {
      this.callbacks.forEach((callback, event) => {
        this.socket.off(event, callback);
      });
      this.callbacks.clear();
    }
  }
}

export const socketService = new SocketService();
export default socketService; 