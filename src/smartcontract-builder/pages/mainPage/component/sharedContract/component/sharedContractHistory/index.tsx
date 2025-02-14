import useContract from "../../../../../../hooks/contract";
import ContentViewer from "../../../../../../components/contentViewer";
import "./index.scss";
import ToTopButton from "../../../../../../components/totop-button";
import UseButton from "./useButton";

const SharedHistory: React.FC = () => {
    const { currentMessages } = useContract();

    return (
        <div className="share-history">
            <ToTopButton />
            <UseButton />
            {currentMessages?.history?.map((msg: Message, index: number) =>
                <ChatMessage key={index} message={msg} />
            )}
        </div>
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

export default SharedHistory;