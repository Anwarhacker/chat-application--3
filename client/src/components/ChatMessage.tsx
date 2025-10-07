import { Message } from "@shared/schema";
import { formatDistanceToNow } from "date-fns";
import { Reply, CornerDownRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ChatMessageProps {
  message: Message;
  isOwnMessage: boolean;
  currentUsername: string;
  onReply?: (message: Message) => void;
  isBeingRepliedTo?: boolean;
}

export default function ChatMessage({
  message,
  isOwnMessage,
  currentUsername,
  onReply,
  isBeingRepliedTo,
}: ChatMessageProps) {
  const formattedTime = formatDistanceToNow(message.timestamp, {
    addSuffix: true,
  });

  return (
    <div
      className={`flex flex-col ${
        isOwnMessage ? "items-end" : "items-start"
      } mb-2 sm:mb-3 group relative`}
      data-testid={`message-${message.id}`}
    >
      {!isOwnMessage && (
        <span
          className="text-xs font-semibold mb-1 px-1 text-foreground"
          data-testid={`username-${message.id}`}
        >
          {message.username}
        </span>
      )}
      <div className="flex items-end gap-1">
        {!isOwnMessage && onReply && (
          <Button
            variant="ghost"
            size="icon"
            className="h-5 w-5 sm:h-6 sm:w-6 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
            onClick={() => onReply(message)}
            data-testid={`button-reply-${message.id}`}
          >
            <Reply className="h-3 w-3" />
          </Button>
        )}
        <div
          className={`max-w-[85%] sm:max-w-xs md:max-w-md lg:max-w-lg px-3 sm:px-4 py-2 transition-all ${
            isOwnMessage
              ? "bg-primary text-primary-foreground rounded-2xl rounded-tr-sm"
              : "bg-secondary text-secondary-foreground rounded-2xl rounded-tl-sm"
          } ${isBeingRepliedTo ? "ring-2 ring-primary/50" : ""}`}
          data-testid={`bubble-${message.id}`}
        >
          {message.replyTo && (
            <div
              className={`mb-2 pb-2 border-l-4 pl-3 rounded-sm ${
                isOwnMessage
                  ? "bg-primary-foreground/10 border-primary-foreground"
                  : "bg-foreground/10 border-foreground"
              }`}
              data-testid={`reply-ref-${message.id}`}
            >
              <div className="flex items-center gap-1 mb-1">
                <CornerDownRight className="h-3 w-3" />
                <span className="text-xs font-semibold">
                  Replying to {message.replyTo.username}
                </span>
              </div>
              <div className="text-xs opacity-75 line-clamp-2">
                {message.replyTo.text}
              </div>
            </div>
          )}

          <p className="text-sm break-words">{message.text}</p>
        </div>
        {isOwnMessage && onReply && (
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6 text-red-700 opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={() => onReply(message)}
            data-testid={`button-reply-${message.id}`}
          >
            <Reply className="h-3 w-3" />
          </Button>
        )}
      </div>
      <span
        className="text-xs opacity-60 mt-1 px-1"
        data-testid={`time-${message.id}`}
      >
        {formattedTime}
      </span>

      {/* Visual connector line when this message is being replied to */}
      {isBeingRepliedTo && (
        <div
          className="absolute -bottom-3 left-8 w-0.5 h-3 bg-primary/30"
          data-testid="reply-connector"
        />
      )}
    </div>
  );
}
