import { useEffect, useRef } from "react";

import { ScrollArea } from "../../../../../components/ui/scroll-area";
import ApprovePanel from "./approvePanel";
import useContract from "../../../../hooks/contract";
import ContentViewer from "../../../../components/contentViewer";
import "./chathistory.scss";

const ChatHistory: React.FC = () => {
  const { currentMessages } = useContract();

  const contentRef = useRef<any>(null);

  const scrollToBottom = () => {
    if (contentRef.current) {
      contentRef.current.scrollTo({
        top: contentRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
    console.log(contentRef.current.scrollHeight);
    console.log("ChatHistory scrolled to bottom");
  }

  useEffect(() => {
    scrollToBottom();
  }, [currentMessages.history.length]);

  return (
    <ScrollArea className="h-[calc(100vh-310px)] mb-2" ref={contentRef}>
      <div className="chat-history ">
        {currentMessages.history.map((msg: Message, index: number) => (
          <ChatMessage key={index} message={msg} />
        ))}
        <ApprovePanel />
      </div>
    </ScrollArea>
  );
};

const ChatMessage = ({ message }: { message: Message }) => {
  return (
    <div
      className={`chat-message ${message?.role === "user"
        ? "user-message"
        : "glassy-background other-message"
        }`}
    >
      <div className="message-content px-4 py-1">
        <ContentViewer content={message?.content} />
      </div>
    </div>
  );
};

export default ChatHistory;
