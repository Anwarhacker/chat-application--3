import { useState } from "react";
import { Button } from "@/components/ui/button";

interface UsernameModalProps {
  onSubmit: (username: string) => void;
}

export default function UsernameModal({ onSubmit }: UsernameModalProps) {
  const [username, setUsername] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim()) {
      onSubmit(username.trim());
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-card border border-card-border rounded-lg p-6 w-full max-w-sm mx-4">
        <h2 className="text-xl font-semibold mb-4 text-card-foreground">Join Chat</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="username" className="block text-sm font-medium mb-2 text-card-foreground">
              Enter your username
            </label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Your name..."
              className="w-full px-4 py-2 bg-background text-foreground rounded-md border border-input focus:outline-none focus:ring-2 focus:ring-primary"
              autoFocus
              data-testid="input-username"
            />
          </div>
          <Button
            type="submit"
            className="w-full"
            disabled={!username.trim()}
            data-testid="button-join"
          >
            Join Chat
          </Button>
        </form>
      </div>
    </div>
  );
}
