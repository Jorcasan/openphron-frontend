import React from "react";
import ChatHistory from "./chathistory"
import ChatInput from "./chatinput"
import "./index.scss";

const Chat = () => {

    return (
        <div className="chat-app">
            <ChatHistory />
            <ChatInput />
        </div>
    );
};

export default Chat;
