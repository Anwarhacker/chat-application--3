import { useState, useEffect, useRef } from "react";
import { Message, ChatUser } from "@shared/schema";
import ChatHeader from "@/components/ChatHeader";
import ChatMessage from "@/components/ChatMessage";
import ChatInput from "@/components/ChatInput";
import UserList from "@/components/UserList";
import UsernameModal from "@/components/UsernameModal";
import EmptyChat from "@/components/EmptyChat";

export default function Chat() {
  const [username, setUsername] = useState<string>("");
  const [userId, setUserId] = useState<string>("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [users, setUsers] = useState<ChatUser[]>([]);
  const [ws, setWs] = useState<WebSocket | null>(null);
  const [replyingTo, setReplyingTo] = useState<Message | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleUsernameSubmit = (name: string) => {
    setUsername(name);
    const id = Math.random().toString(36).substr(2, 9);
    setUserId(id);

    const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
    const websocket = new WebSocket(`${protocol}//${window.location.host}/ws`);

    websocket.onopen = () => {
      websocket.send(
        JSON.stringify({
          type: "join",
          username: name,
          userId: id,
        })
      );
    };

    websocket.onmessage = (event) => {
      const data = JSON.parse(event.data);

      if (data.type === "message") {
        setMessages((prev) => [...prev, data.message]);
      } else if (data.type === "users") {
        setUsers(data.users);
      } else if (data.type === "history") {
        setMessages(data.messages);
      }
    };

    websocket.onerror = (error) => {
      console.error("WebSocket error:", error);
    };

    websocket.onclose = () => {
      console.log("WebSocket connection closed");
    };

    setWs(websocket);

    return () => {
      websocket.close();
    };
  };

  const handleSendMessage = (
    text: string,
    replyTo?: { id: string; username: string; text: string }
  ) => {
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(
        JSON.stringify({
          type: "message",
          text,
          username,
          userId,
          replyTo,
        })
      );
    }
  };

  const handleReply = (message: Message) => {
    setReplyingTo(message);
  };

  const handleCancelReply = () => {
    setReplyingTo(null);
  };

  // Find which messages are being replied to
  const repliedToIds = new Set(
    messages.filter((msg) => msg.replyTo).map((msg) => msg.replyTo!.id)
  );

  if (!username) {
    return <UsernameModal onSubmit={handleUsernameSubmit} />;
  }

  return (
    <div className="h-screen flex flex-col bg-background">
      <ChatHeader onlineCount={users.length} />
      <div className="flex-1 flex overflow-hidden">
        <div className="flex-1 flex flex-col min-w-0">
          <div
            className="flex-1 overflow-y-auto p-2 sm:p-4"
            data-testid="messages-container"
          >
            {messages.length === 0 ? (
              <EmptyChat />
            ) : (
              <>
                {messages.map((message) => (
                  <ChatMessage
                    key={message.id}
                    message={message}
                    isOwnMessage={message.username === username}
                    currentUsername={username}
                    onReply={handleReply}
                    isBeingRepliedTo={repliedToIds.has(message.id)}
                  />
                ))}
                <div ref={messagesEndRef} />
              </>
            )}
          </div>
          <ChatInput
            onSendMessage={handleSendMessage}
            disabled={!ws || ws.readyState !== WebSocket.OPEN}
            replyingTo={replyingTo}
            onCancelReply={handleCancelReply}
          />
        </div>
        <UserList users={users} currentUserId={userId} />
      </div>
    </div>
  );
}
