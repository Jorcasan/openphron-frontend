import { useEffect, useMemo, useRef, useState } from "react";

import ApprovePanel from "./approvePanel";
import useContract from "../../../../hooks/contract";
import ContentViewer from "../../../../components/contentViewer";
import "./chathistory.scss";
import useTypeWriterEffect from "smartcontract-builder/hooks/typewriter";

const ChatHistory: React.FC = () => {
  const { currentContract, currentMessages, stepId } = useContract();
  const { newTypingMessage } = useTypeWriterEffect();

  const contentRef = useRef<any>(null);

  useEffect(() => {
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: "smooth",
    });
  }, [currentMessages.history.length, stepId]);

  const newMessageId = useMemo(() => {
    if (!newTypingMessage) return;
    if (!currentContract) return;
    if (newTypingMessage.contractId !== currentContract._id) return;
    if (newTypingMessage.stepId !== stepId) return
    return newTypingMessage.index;
  }, [currentMessages, newTypingMessage, currentContract, stepId])

  return (
    <div ref={contentRef} className="chat-history">
      {currentMessages.history.map((msg: Message, index: number) => (
        <ChatMessage key={index} message={msg} isNewMessage={index == newMessageId} />
      ))}
      <ApprovePanel />
    </div>
  );
};

const ChatMessage = ({ message, isNewMessage }: { message: Message, isNewMessage: boolean }) => {
  const { cleanTypingMessage } = useTypeWriterEffect();
  const [isTyping, setIsTyping] = useState(false);
  useEffect(() => {
    if (isNewMessage) {
      setIsTyping(true);
      cleanTypingMessage();
      setTimeout(() => {
        setIsTyping(false)
      }, 5000);
    }
  }, [isNewMessage]);

  return (
    <div
      className={`chat-message ${message?.role === "user"
        ? "user-message"
        : "glassy-background other-message"
        }`}
    >
      <div className="message-content px-4 py-1">
        {isTyping ? (<div>isThinking...</div>) : (
          <ContentViewer content={message?.content} />
        )}
      </div>
    </div>
  );
};

export default ChatHistory;
