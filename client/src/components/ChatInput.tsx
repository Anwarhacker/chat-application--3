import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Send, X } from "lucide-react";
import EmojiPicker from "./EmojiPicker";
import { Message } from "@shared/schema";

interface ChatInputProps {
  onSendMessage: (
    text: string,
    replyTo?: { id: string; username: string; text: string }
  ) => void;
  disabled?: boolean;
  replyingTo?: Message | null;
  onCancelReply?: () => void;
}

export default function ChatInput({
  onSendMessage,
  disabled = false,
  replyingTo,
  onCancelReply,
}: ChatInputProps) {
  const [message, setMessage] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() && !disabled) {
      const replyData = replyingTo
        ? {
            id: replyingTo.id,
            username: replyingTo.username,
            text: replyingTo.text,
          }
        : undefined;

      onSendMessage(message.trim(), replyData);
      setMessage("");
      onCancelReply?.();
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    } else if (e.key === "Escape" && replyingTo) {
      onCancelReply?.();
    }
  };

  const handleEmojiSelect = (emoji: string) => {
    const input = inputRef.current;
    if (input) {
      const cursorPosition = input.selectionStart || message.length;
      const newMessage =
        message.slice(0, cursorPosition) +
        emoji +
        message.slice(cursorPosition);
      setMessage(newMessage);

      setTimeout(() => {
        input.focus();
        input.setSelectionRange(
          cursorPosition + emoji.length,
          cursorPosition + emoji.length
        );
      }, 0);
    } else {
      setMessage(message + emoji);
    }
  };

  return (
    <div className="border-t bg-background">
      {replyingTo && (
        <div
          className="px-2 sm:px-4 pt-2 sm:pt-3 pb-1 sm:pb-2 flex items-center gap-2 bg-muted/30"
          data-testid="reply-banner"
        >
          <div className="flex-1 border-l-2 border-primary pl-2 sm:pl-3 min-w-0">
            <div className="text-xs font-semibold text-foreground truncate">
              Replying to {replyingTo.username}
            </div>
            <div className="text-xs text-muted-foreground truncate">
              {replyingTo.text}
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-5 w-5 sm:h-6 sm:w-6 flex-shrink-0"
            onClick={onCancelReply}
            data-testid="button-cancel-reply"
          >
            <X className="h-3 w-3" />
          </Button>
        </div>
      )}
      <form onSubmit={handleSubmit} className="p-2 sm:p-4">
        <div className="flex gap-2 items-end">
          <input
            ref={inputRef}
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder={
              replyingTo ? "Type your reply..." : "Type a message..."
            }
            disabled={disabled}
            className="flex-1 px-3 sm:px-4 py-2 sm:py-3 bg-secondary text-foreground rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-primary text-sm sm:text-base min-h-[40px] sm:min-h-[48px]"
            data-testid="input-message"
          />
          <EmojiPicker onEmojiSelect={handleEmojiSelect} />
          <Button
            type="submit"
            size="icon"
            disabled={!message.trim() || disabled}
            className="h-10 w-10 sm:h-12 sm:w-12 flex-shrink-0"
            data-testid="button-send"
          >
            <Send className="h-4 w-4 sm:h-5 sm:w-5" />
          </Button>
        </div>
      </form>
    </div>
  );
}
