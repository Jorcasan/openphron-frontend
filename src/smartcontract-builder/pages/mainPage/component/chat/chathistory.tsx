import { useContext, useEffect, useRef } from "react";
import "./chathistory.scss";
import ApprovePanel from "./approvePanel";
import useContract from "../../../../hooks/contract";
import { GlobalContext } from "../../../../context";
import ContentViewer from "../../../../components/contentViewer";

const ChatHistory: React.FC = () => {
  const { state } = useContext(GlobalContext) as ContractContextValue;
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
    <div className="chat-history mb-5" ref={contentRef}>
      {currentMessages.history.map((msg: Message, index: number) => (
        <ChatMessage key={index} message={msg} />
      ))}
      <ApprovePanel />
    </div>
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
      <div className="message-content px-4 py-1 rounded-[6px]">
        <ContentViewer content={message.content} />
      </div>
    </div>
  );
};

export default ChatHistory;
