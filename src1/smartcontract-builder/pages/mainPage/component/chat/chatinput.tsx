import { useContext, useState } from "react";
import { Textarea } from "../../../../../components/ui/textarea";
import LoadingButton from "../../../../components/buttons";
import { Button } from "../../../../../components/ui/button";
import useContract from "../../../../hooks/contract";
import { GlobalContext } from "../../../../context";
import { ContractContext } from "../../../../context";
import "./chatinput.scss";
import { Send } from "lucide-react";

const ChatInput = () => {
  // const { state, update } = useContext(GlobalContext) as ContractContextValue;
  // const { sendMessage } = useContract() as UseContractReturn;
  // const { currentContract }: { currentContract: any } = useContract();

  const { state, update } = useContext(ContractContext) as ContractContextValue;
  const { sendMessage } = useContract() as UseContractReturn;
  const { currentContract }: { currentContract: any } = useContract();

  const [userInput, setUserInput] = useState("");

  const handleSendMessage = async () => {
    if (state.isLoading) return;
    if (!userInput.trim() || !currentContract) return;
    setUserInput("");
    await sendMessage(currentContract._id, userInput);
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLTextAreaElement | HTMLInputElement>
  ) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      console.log("Enter key pressed");
      handleSendMessage();
    }
  };

  const changeInput = (value) => {
    update({ isUserActive: true });
    setUserInput(value);
  };

  return (
    <div className="bg-white rounded-[16px] w-full p-4 shadow-md">
      <div className="flex flex-wrap items-end gap-2">
        <div className="flex-grow">
          <Textarea
            className="chat-input rounded-[6px]  min-h-[80px] resize-none"
            placeholder="Type your message here..."
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onKeyDown={handleKeyDown}
          />
        </div>
        <Button
          className="rounded-[6px] h-10 px-4"
          onClick={handleSendMessage}
          disabled={state.isLoading || userInput.trim() === ""}
        >
          {state.isLoading ? (
            <span className="loading loading-spinner loading-sm"></span>
          ) : (
            <>
              <Send className="w-4 h-4 mr-2" />
              Send
            </>
          )}
        </Button>
      </div>
    </div>
  );
};

export default ChatInput;
