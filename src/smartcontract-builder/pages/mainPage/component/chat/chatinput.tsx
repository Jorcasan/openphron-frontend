import { useContext, useState } from "react";
import LoadingButton from "../../../../components/buttons";
import useContract from "../../../../hooks/contract"
import { ContractContext } from "../../../../context";
import "./chatinput.scss";

const ChatInput = () => {
    const { state, update } = useContext(ContractContext) as ContractContextValue;
    const { sendMessage } = useContract() as UseContractReturn;
    const { currentContract }: { currentContract: any } = useContract()

    const [userInput, setUserInput] = useState("");

    const handleSendMessage = async () => {
        if (state.isLoading) return;
        if (!userInput.trim()) return;
        setUserInput("");
        await sendMessage(currentContract._id, userInput);
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement | HTMLInputElement>) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            console.log("Enter key pressed");
            handleSendMessage();
        }
    };

    const changeInput = (value) => {
        update({ isUserActive: true })
        setUserInput(value);
    }

    return (
        <div className="chat-input-panel">
            <textarea
                className="chat-input"
                placeholder="Type your message here..."
                value={userInput}
                onChange={(e) => changeInput(e.target.value)}
                onKeyDown={handleKeyDown}
            />
            <div className="input-actions">
                <LoadingButton className="send-button" onClick={handleSendMessage}>Send</LoadingButton>
            </div>
        </div>
    )
}

export default ChatInput;