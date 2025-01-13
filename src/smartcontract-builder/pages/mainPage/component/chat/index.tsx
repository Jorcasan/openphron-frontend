import React from "react";
import ChatHistory from "./chathistory";
import ChatInput from "./chatinput";
import "./index.scss";

const Chat = () => {
  return (
    <>
      <ChatHistory />
      <ChatInput />
    </>
  );
};

export default Chat;
