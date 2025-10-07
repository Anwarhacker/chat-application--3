import { MessageCircle } from "lucide-react";

export default function EmptyChat() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
      <MessageCircle className="h-16 w-16 mb-4 opacity-50" />
      <p className="text-sm">No messages yet. Start the conversation!</p>
    </div>
  );
}
