
import { useState, useEffect } from "react";
import { formatDistanceToNow } from "date-fns";
import { User, Bot } from "lucide-react";

interface ChatMessageProps {
  message: string;
  isUser: boolean;
}

const ChatMessage = ({ message, isUser }: ChatMessageProps) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`flex items-start gap-3 transition-opacity duration-300 ease-in-out ${visible ? "opacity-100" : "opacity-0"
        } ${isUser ? "animate-slide-in" : "animate-scale-in"}`}
    >
      <div
        className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${isUser ? "bg-purple-100" : "bg-purple-50"
          }`}
      >
        {isUser ? (
          <User className="w-4 h-4 text-purple-600" />
        ) : (
          <Bot className="w-4 h-4 text-purple-600" />
        )}
      </div>
      <div className="flex-1 space-y-1 max-w-[90%]">
        <div className="flex items-center gap-2">
          <span className="font-medium text-sm">
            {isUser ? "You" : "AI Assistant"}
          </span>
          <span className="text-xs text-muted-foreground">
            {formatDistanceToNow(new Date(), { addSuffix: true })}
          </span>
        </div>
        <div
          className={`p-3 rounded-lg text-sm break-words ${isUser
            ? "bg-secondary text-foreground"
            : "glass-dark text-foreground"
            }`}
        >
          {message}
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;