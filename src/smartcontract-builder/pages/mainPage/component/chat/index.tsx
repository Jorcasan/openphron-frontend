import React from "react";
import ChatHistory from "./chathistory";
import ChatInput from "./chatinput";
import "./index.scss";

const Chat = () => {
  return (
    <div className="px-4 xl:px-6">
      <ChatHistory />
      <ChatInput />
    </div>
  );
};

export default Chat;
