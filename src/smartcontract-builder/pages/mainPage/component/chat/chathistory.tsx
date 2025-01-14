import { useContext, useEffect, useRef } from "react";
import "./chathistory.scss";
import ApprovePanel from "./approvePanel";
import useContract from "../../../../hooks/contract";
import { ContractContext } from "../../../../context";
import ContentViewer from "../../../../components/contentViewer";
import { ScrollArea } from "../../../../../components/ui/scroll-area";

const ChatHistory: React.FC = () => {
  const { state } = useContext(ContractContext) as ContractContextValue;
  const { currentMessages } = useContract();

  const contentRef = useRef<any>(null);

  useEffect(() => {
    console.log("ChatHistory scrolled to bottom");
    if (contentRef.current) {
      contentRef.current.scrollTo({
        top: contentRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [state.contracts]);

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
      className={`chat-message ${
        message.role === "user"
          ? "user-message"
          : "glassy-background other-message"
      }`}
    >
      <div className="message-content px-4 py-1">
        <ContentViewer content={message.content} />
      </div>
    </div>
  );
};

export default ChatHistory;
