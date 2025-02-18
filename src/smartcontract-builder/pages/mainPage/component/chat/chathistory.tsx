import { useContext, useEffect, useMemo, useRef, useState } from "react";

import ContentViewer from "smartcontract-builder/components/contentViewer";
import useTypeWriterEffect from "smartcontract-builder/hooks/typewriter";
import { TypewriterEffect } from "components/shared/TypewriterEffect";
import { ContractContext } from "smartcontract-builder/context";
import useContracts from "smartcontract-builder/hooks/contracts";
import useContract from "smartcontract-builder/hooks/contract";
import ApprovePanel from "./approvePanel";
import "./chathistory.scss";

const ChatHistory: React.FC = () => {
  const { currentContract, currentMessages, stepId } = useContract();
  const { contractId } = useContracts();
  const { newTypingMessage } = useTypeWriterEffect();

  const contentRef = useRef<any>(null);

  useEffect(() => {
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: "smooth",
    });
  }, [currentMessages.history.length, stepId, contractId]);

  const newTypingMessageId = useMemo(() => {
    if (!newTypingMessage) return;
    if (!currentContract) return;
    if (newTypingMessage.contractId !== currentContract._id) return;
    if (newTypingMessage.stepId !== stepId) return;
    return newTypingMessage.index;
  }, [currentMessages, newTypingMessage, currentContract, stepId]);

  return (
    <div ref={contentRef} className="chat-history">
      {currentMessages.history.map((msg: Message, index: number) => (
        <ChatMessage
          key={index}
          message={msg}
          isTypingMessage={index == newTypingMessageId}
        />
      ))}
      <ApprovePanel />
    </div>
  );
};

const ChatMessage = ({
  message,
  isTypingMessage,
}: {
  message: Message;
  isTypingMessage: boolean;
}) => {
  const { cleanTypingMessage } = useTypeWriterEffect();
  const { update } = useContext(ContractContext) as ContractContextValue;
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    if (isTypingMessage) {
      update({ isLoading: true });
      setIsTyping(true);
      cleanTypingMessage();

      setTimeout(() => {
        setIsTyping(false);
        update({ isLoading: false });
      }, 5000);
    }
  }, [isTypingMessage]);

  return (
    <div
      className={`chat-message ${message?.role === "user"
        ? "user-message"
        : "glassy-background other-message"
        }`}
    >
      <div className="message-content px-4 py-1">
        {isTyping ? (
          <TypewriterEffect text={message.content} speed={50} />
        ) : (
          <ContentViewer content={message?.content} />
        )}
      </div>
    </div>
  );
};

export default ChatHistory;
