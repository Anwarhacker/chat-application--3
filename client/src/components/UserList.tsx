import { ChatUser } from "@shared/schema";
import { Users } from "lucide-react";

interface UserListProps {
  users: ChatUser[];
  currentUserId: string;
}

export default function UserList({ users, currentUserId }: UserListProps) {
  return (
    <>
      {/* Desktop UserList */}
      <div className="border-l bg-background h-full w-48 lg:w-64 hidden lg:block">
        <div className="p-3 lg:p-4 border-b">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            <h3 className="font-semibold text-sm">Online ({users.length})</h3>
          </div>
        </div>
        <div
          className="p-2 lg:p-4 space-y-1 lg:space-y-2 overflow-y-auto"
          data-testid="user-list"
        >
          {users.map((user) => (
            <div
              key={user.id}
              className="flex items-center gap-2 lg:gap-3 p-2 rounded-md hover:bg-muted/50 transition-colors"
              data-testid={`user-${user.id}`}
            >
              <div className="h-7 w-7 lg:h-8 lg:w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs lg:text-sm font-semibold flex-shrink-0">
                {user.username.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1 min-w-0 flex items-center gap-2">
                <span className="text-xs lg:text-sm font-medium truncate">
                  {user.id === currentUserId
                    ? `${user.username} (You)`
                    : user.username}
                </span>
                <div
                  className="h-1.5 w-1.5 lg:h-2 lg:w-2 rounded-full bg-status-online flex-shrink-0"
                  data-testid={`status-${user.id}`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile/Tablet UserList - Collapsible */}
      <div className="lg:hidden">
        <div className="border-l bg-background h-full w-12 hover:w-48 group transition-all duration-200 overflow-hidden">
          <div className="p-2 border-b h-12 flex items-center justify-center">
            <Users className="h-4 w-4" />
          </div>
          <div
            className="p-2 space-y-1 opacity-0 group-hover:opacity-100 transition-opacity"
            data-testid="user-list"
          >
            {users.map((user) => (
              <div
                key={user.id}
                className="flex items-center gap-2 p-1.5 rounded-md hover:bg-muted/50 transition-colors"
                data-testid={`user-${user.id}`}
              >
                <div className="h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-semibold flex-shrink-0">
                  {user.username.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0 flex items-center gap-1">
                  <span className="text-xs font-medium truncate">
                    {user.id === currentUserId
                      ? `${user.username} (You)`
                      : user.username}
                  </span>
                  <div
                    className="h-1.5 w-1.5 rounded-full bg-status-online flex-shrink-0"
                    data-testid={`status-${user.id}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
