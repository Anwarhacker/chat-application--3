import { Users } from "lucide-react";

interface ChatHeaderProps {
  onlineCount: number;
}

export default function ChatHeader({ onlineCount }: ChatHeaderProps) {
  return (
    <header className="border-b bg-background p-2 sm:p-4 h-14 sm:h-16 flex items-center justify-between">
      <h1 className="text-lg sm:text-xl font-bold text-foreground truncate">
        Chat App
      </h1>
      <div className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-xs sm:text-sm">
        <div
          className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-status-online"
          data-testid="status-indicator"
        />
        <Users className="h-3 w-3 sm:h-4 sm:w-4" />
        <span
          className="font-medium hidden xs:inline"
          data-testid="text-online-count"
        >
          {onlineCount} online
        </span>
        <span className="font-medium xs:hidden" data-testid="text-online-count">
          {onlineCount}
        </span>
      </div>
    </header>
  );
}
