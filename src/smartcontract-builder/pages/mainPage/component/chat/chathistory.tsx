import { useEffect, useRef } from "react";

import { ScrollArea } from "../../../../../components/ui/scroll-area";
import ApprovePanel from "./approvePanel";
import useContract from "../../../../hooks/contract";
import ContentViewer from "../../../../components/contentViewer";
import "./chathistory.scss";

const ChatHistory: React.FC = () => {
  const { currentMessages, stepId } = useContract();

  const contentRef = useRef<any>(null);

  // const scrollToBottom = () => {
  //   console.log(
  //     "contentRef.current.scrollHeight",
  //     contentRef.current.scrollHeight
  //   );
  //   if (contentRef.current) {
  //     window.scrollTo({
  //       top: contentRef.current.scrollHeight,
  //       behavior: "smooth",
  //     });
  //   }
  //   window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
  // };

  // useEffect(() => {
  //   scrollToBottom();
  // }, [currentMessages.history.length, stepId]);

  useEffect(() => {
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: "smooth",
    });
  }, [currentMessages.history.length, stepId]);

  // useEffect(() => {
  //   // Log to see which element's scrollHeight changes
  //   console.log("Body:", document.body.scrollHeight);
  //   console.log("DocElem:", document.documentElement.scrollHeight);

  //   // Use the larger one (often document.documentElement.scrollHeight)
  //   window.scrollTo({
  //     top: document.documentElement.scrollHeight,
  //     behavior: "smooth",
  //   });
  // }, [currentMessages, stepId]);

  return (
    <div ref={contentRef} className="chat-history">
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
        message?.role === "user"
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
