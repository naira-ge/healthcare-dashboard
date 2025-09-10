/**
 * WebSocket Service for Real-time Features
 * Implements TAKE_HOME_TASK.md Real-time Features stretch goal
 * Provides live updates, notifications, and real-time data synchronization
 */

export interface WebSocketMessage {
  type: string;
  data: any;
  timestamp: string;
  id: string;
}

export interface PatientUpdateMessage extends WebSocketMessage {
  type: 'PATIENT_UPDATED' | 'PATIENT_CREATED' | 'PATIENT_DELETED';
  data: {
    patientId: string;
    changes: any;
    updatedBy: string;
  };
}

export interface NotificationMessage extends WebSocketMessage {
  type: 'NOTIFICATION';
  data: {
    title: string;
    message: string;
    severity: 'info' | 'warning' | 'error' | 'success';
    patientId?: string;
    appointmentId?: string;
  };
}

export interface ActivityMessage extends WebSocketMessage {
  type: 'ACTIVITY_FEED';
  data: {
    activityType: string;
    patientName: string;
    user: string;
    timestamp: string;
    severity: 'low' | 'medium' | 'high';
    description: string;
  };
}

type WebSocketEventCallback = (message: WebSocketMessage) => void;

class WebSocketService {
  private ws: WebSocket | null = null;
  private readonly url: string;
  private reconnectAttempts = 0;
  private readonly maxReconnectAttempts = 5;
  private readonly reconnectDelay = 1000;
  private readonly listeners: Map<string, WebSocketEventCallback[]> = new Map();
  private isConnected = false;
  private heartbeatInterval: NodeJS.Timeout | null = null;

  constructor(url: string = 'ws://localhost:8080/ws') {
    this.url = url;
    this.connect();
  }

  private connect(): void {
    // Skip WebSocket connection in development if no server is available
    if (process.env.NODE_ENV === 'development') {
      console.info('WebSocket: Skipping connection in development mode (no server available)');
      // Simulate connected state for demo purposes
      setTimeout(() => {
        this.isConnected = true;
        this.emit('connected', {
          type: 'connected',
          data: { status: 'simulated' },
          timestamp: new Date().toISOString(),
          id: 'simulated-connection'
        });
      }, 1000);
      return;
    }

    try {
      this.ws = new WebSocket(this.url);
      this.setupEventListeners();
    } catch (error) {
      console.error('Failed to create WebSocket connection:', error);
      this.scheduleReconnect();
    }
  }

  private setupEventListeners(): void {
    if (!this.ws) return;

    this.ws.onopen = () => {
      console.log('WebSocket connected');
      this.isConnected = true;
      this.reconnectAttempts = 0;
      this.startHeartbeat();
      this.emit('connected', {
        type: 'connected',
        data: {},
        timestamp: new Date().toISOString(),
        id: 'connection'
      });
    };

    this.ws.onmessage = (event) => {
      try {
        const message: WebSocketMessage = JSON.parse(event.data);
        this.handleMessage(message);
      } catch (error) {
        console.error('Failed to parse WebSocket message:', error);
      }
    };

    this.ws.onclose = (event) => {
      console.log('WebSocket disconnected:', event.code, event.reason);
      this.isConnected = false;
      this.stopHeartbeat();

      if (
        !event.wasClean &&
        this.reconnectAttempts < this.maxReconnectAttempts
      ) {
        this.scheduleReconnect();
      }

      this.emit('disconnected', {
        type: 'disconnected',
        data: { code: event.code, reason: event.reason },
        timestamp: new Date().toISOString(),
        id: 'disconnection'
      });
    };

    this.ws.onerror = (event) => {
      const errEvent = event as unknown as { message?: string; type?: string };
      const errorDetails = {
        message: errEvent?.message || 'Unknown WebSocket error',
        eventType: errEvent?.type || 'error',
        readyState: this.ws?.readyState,
        url: this.url
      };

      // Use warn to avoid noisy red console in dev when server is absent
      console.warn('WebSocket error', errorDetails);

      this.emit('error', {
        type: 'error',
        data: errorDetails,
        timestamp: new Date().toISOString(),
        id: 'error'
      });
    };
  }

  private handleMessage(message: WebSocketMessage): void {
    // Emit to all listeners for this message type
    const typeListeners = this.listeners.get(message.type) || [];
    const allListeners = this.listeners.get('*') || [];

    [...typeListeners, ...allListeners].forEach((callback) => {
      try {
        callback(message);
      } catch (error) {
        console.error('Error in WebSocket message handler:', error);
      }
    });
  }

  private emit(type: string, message: WebSocketMessage): void {
    this.handleMessage({ ...message, type });
  }

  private scheduleReconnect(): void {
    if (this.reconnectAttempts >= this.maxReconnectAttempts) {
      console.error('Max reconnection attempts reached');
      return;
    }

    this.reconnectAttempts++;
    const delay = this.reconnectDelay * Math.pow(2, this.reconnectAttempts - 1);

    console.log(
      `Reconnecting in ${delay}ms (attempt ${this.reconnectAttempts})`
    );

    setTimeout(() => {
      this.connect();
    }, delay);
  }

  private startHeartbeat(): void {
    this.heartbeatInterval = setInterval(() => {
      if (this.isConnected && this.ws?.readyState === WebSocket.OPEN) {
        this.send({
          type: 'HEARTBEAT',
          data: {},
          timestamp: new Date().toISOString(),
          id: `heartbeat-${Date.now()}`
        });
      }
    }, 30000); // Send heartbeat every 30 seconds
  }

  private stopHeartbeat(): void {
    if (this.heartbeatInterval) {
      clearInterval(this.heartbeatInterval);
      this.heartbeatInterval = null;
    }
  }

  public send(message: WebSocketMessage): void {
    // In development mode with simulated connection, just log the message
    if (process.env.NODE_ENV === 'development' && !this.ws) {
      console.info('WebSocket (simulated): Message would be sent:', message);
      return;
    }

    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(message));
    } else {
      console.warn('WebSocket is not connected. Message not sent:', message);
    }
  }

  public subscribe(
    messageType: string,
    callback: WebSocketEventCallback
  ): () => void {
    if (!this.listeners.has(messageType)) {
      this.listeners.set(messageType, []);
    }

    this.listeners.get(messageType)!.push(callback);

    // Return unsubscribe function
    return () => {
      const callbacks = this.listeners.get(messageType);
      if (callbacks) {
        const index = callbacks.indexOf(callback);
        if (index > -1) {
          callbacks.splice(index, 1);
        }
      }
    };
  }

  public unsubscribe(
    messageType: string,
    callback?: WebSocketEventCallback
  ): void {
    if (!callback) {
      this.listeners.delete(messageType);
      return;
    }

    const callbacks = this.listeners.get(messageType);
    if (callbacks) {
      const index = callbacks.indexOf(callback);
      if (index > -1) {
        callbacks.splice(index, 1);
      }
    }
  }

  public getConnectionStatus(): boolean {
    return this.isConnected;
  }

  public disconnect(): void {
    this.stopHeartbeat();
    if (this.ws) {
      this.ws.close(1000, 'Client disconnect');
      this.ws = null;
    }
    this.isConnected = false;
  }

  // High-level methods for specific use cases
  public subscribeToPatientUpdates(
    callback: (message: PatientUpdateMessage) => void
  ): () => void {
    const unsubscribers = [
      this.subscribe('PATIENT_UPDATED', callback as WebSocketEventCallback),
      this.subscribe('PATIENT_CREATED', callback as WebSocketEventCallback),
      this.subscribe('PATIENT_DELETED', callback as WebSocketEventCallback)
    ];

    return () => unsubscribers.forEach((unsub) => unsub());
  }

  public subscribeToNotifications(
    callback: (message: NotificationMessage) => void
  ): () => void {
    return this.subscribe('NOTIFICATION', callback as WebSocketEventCallback);
  }

  public subscribeToActivityFeed(
    callback: (message: ActivityMessage) => void
  ): () => void {
    return this.subscribe('ACTIVITY_FEED', callback as WebSocketEventCallback);
  }

  public sendPatientUpdate(
    patientId: string,
    changes: any,
    updatedBy: string
  ): void {
    this.send({
      type: 'PATIENT_UPDATE',
      data: { patientId, changes, updatedBy },
      timestamp: new Date().toISOString(),
      id: `patient-update-${patientId}-${Date.now()}`
    });
  }

  public sendNotification(
    title: string,
    message: string,
    severity: 'info' | 'warning' | 'error' | 'success',
    metadata?: any
  ): void {
    this.send({
      type: 'SEND_NOTIFICATION',
      data: { title, message, severity, ...metadata },
      timestamp: new Date().toISOString(),
      id: `notification-${Date.now()}`
    });
  }
}

// Singleton instance
let webSocketService: WebSocketService | null = null;

export const getWebSocketService = (): WebSocketService => {
  webSocketService ??= new WebSocketService();
  return webSocketService;
};

// React hook for WebSocket
export const useWebSocket = () => {
  return getWebSocketService();
};

export default WebSocketService;
