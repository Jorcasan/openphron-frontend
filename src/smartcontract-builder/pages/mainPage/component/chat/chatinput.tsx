import { useContext, useState } from "react";
import { Send } from "lucide-react";

import { Textarea } from "../../../../../components/ui/textarea";
import { Button } from "../../../../../components/ui/button";
import { ContractContext } from "../../../../context";
import useContract from "../../../../hooks/contract";
import "./chatinput.scss";
import LoadingButton from "../../../../components/buttons";
import useContracts from "smartcontract-builder/hooks/contracts";

const ChatInput = () => {

  const { state, update } = useContext(ContractContext) as ContractContextValue;
  const { sendMessage } = useContract() as UseContractReturn;
  const { currentContract }: { currentContract: any } = useContract();
  const { setIsUserActive, setIsLoading } = useContracts();

  const [userInput, setUserInput] = useState("");
  const [available, setAvailable] = useState(true);

  const handleSendMessage = async () => {
    if (state.isLoading) return;
    if (!userInput.trim()) return;
    if (!currentContract) return;
    setUserInput("");
    await sendMessage(currentContract._id, userInput);
  }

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
    if (state.isLoading) return;
    setIsUserActive(true);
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
            onChange={(e) => changeInput(e.target.value)}
            onKeyDown={handleKeyDown}
          />
        </div>
        <div className="" >
          {/* <h5>{state.total_token}</h5> */}
          <LoadingButton
            className="rounded-[6px] h-10 px-4"
            disabled={state.isLoading || userInput.trim() === ""}
            onClick={handleSendMessage}
          >
            {!state.isLoading && <Send className="w-4 h-4 mr-2" />}
            Send
          </LoadingButton>
        </div>
      </div>
    </div>
  );
};

export default ChatInput;
