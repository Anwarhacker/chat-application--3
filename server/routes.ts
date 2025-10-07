import type { Express } from "express";
import { createServer, type Server } from "http";
import { WebSocketServer, WebSocket } from "ws";
import { Message, ChatUser } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  const httpServer = createServer(app);
  
  const wss = new WebSocketServer({ noServer: true });

  const messages: Message[] = [];
  const users = new Map<WebSocket, ChatUser>();

  function broadcastUsers() {
    const userList = Array.from(users.values());
    const message = JSON.stringify({
      type: 'users',
      users: userList,
    });

    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(message);
      }
    });
  }

  function broadcastMessage(message: Message) {
    const data = JSON.stringify({
      type: 'message',
      message,
    });

    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(data);
      }
    });
  }

  httpServer.on('upgrade', (request, socket, head) => {
    if (request.url === '/ws') {
      wss.handleUpgrade(request, socket, head, (ws) => {
        wss.emit('connection', ws, request);
      });
    }
  });

  wss.on('connection', (ws: WebSocket) => {
    console.log('New chat WebSocket connection');

    ws.on('message', (data: string) => {
      try {
        const parsed = JSON.parse(data.toString());

        if (parsed.type === 'join') {
          const user: ChatUser = {
            id: parsed.userId,
            username: parsed.username,
          };
          users.set(ws, user);

          ws.send(JSON.stringify({
            type: 'history',
            messages,
          }));

          broadcastUsers();
        } else if (parsed.type === 'message') {
          const message: Message = {
            id: Math.random().toString(36).substr(2, 9),
            username: parsed.username,
            text: parsed.text,
            timestamp: Date.now(),
            replyTo: parsed.replyTo,
          };

          messages.push(message);
          broadcastMessage(message);
        }
      } catch (error) {
        console.error('Error processing message:', error);
      }
    });

    ws.on('close', () => {
      users.delete(ws);
      broadcastUsers();
      console.log('Chat WebSocket connection closed');
    });

    ws.on('error', (error) => {
      console.error('Chat WebSocket error:', error);
    });
  });

  return httpServer;
}
