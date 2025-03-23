import { useEffect, useMemo, useRef } from "react";
import ChatMessage from "../components/ChatMessage";
import MessageInput from "../components/MessageInput";
import useContract from "smartcontract-builder/hooks/contract";

const ChatArea = () => {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { currentContract, currentMessages } = useContract();

  const messages = useMemo(() => {
    if (!currentContract) return [];
    return currentContract.steps.map((step: any) => step.history).flat();
  }, [currentContract])

  // Auto-scroll to the bottom when new messages are added
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [currentContract]);

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto pr-1 pl-3">
        <div className="space-y-4 pb-4">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-8">
              <div className="w-16 h-16 mb-4 rounded-full bg-purple-100 flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-8 h-8 text-purple-500"
                >
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                </svg>
              </div>
              <h3 className="text-lg font-medium text-foreground">Start a conversation</h3>
              <p className="text-muted-foreground mt-2 max-w-sm text-sm">
                Ask the AI assistant about code, design, or any technical questions
              </p>
            </div>
          ) : (
            messages.map((message, index) => (
              <ChatMessage
                key={index}
                message={message.content}
                isUser={message.role === "user"}
              />
            ))
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>
      <MessageInput />
    </div>
  );
};

export default ChatArea;
