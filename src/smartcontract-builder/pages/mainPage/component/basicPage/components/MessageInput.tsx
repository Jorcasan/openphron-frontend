
import { useState, FormEvent, KeyboardEvent, useContext } from "react";
import { LoaderPinwheel, Send } from "lucide-react";
import useContract from "smartcontract-builder/hooks/contract";
import useContracts from "smartcontract-builder/hooks/contracts";
import { ContractContext } from "smartcontract-builder/context";
import { Box, Button, TextField } from "@mui/material";

const MessageInput = () => {
  const { state } = useContext(ContractContext) as ContractContextValue;
  const { currentContract, sendMessage } = useContract() as UseContractReturn;
  const { setIsUserActive } = useContracts();

  const [userInput, setUserInput] = useState("");

  const handleSendMessage = async () => {
    if (state.isLoading) return;
    if (!userInput.trim()) return;
    setUserInput("");
    await sendMessage(currentContract?._id, userInput);
  };

  const handleKeyDown = (e: any) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const changeInput = (value: string) => {
    if (!state.isUserActive) setIsUserActive(true);
    setUserInput(value);
  };

  return (
    <form onSubmit={handleSendMessage} className="mt-4">
      <div className="relative">
        <Box display="flex" alignItems="center" gap={2}>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="Type your message here..."
            value={userInput}
            onChange={(e) => changeInput(e.target.value)}
            onKeyDown={handleKeyDown}
            multiline
            maxRows={4}
            sx={{
              borderRadius: '10px',
              '& .MuiOutlinedInput-root': {
                '& fieldset': {
                  borderColor: '#e0e0e0',
                },
                '&:hover fieldset': {
                  borderColor: '#7140bf',
                },
                '&.Mui-focused fieldset': {
                  borderColor: '#7140bf'
                },
              },
              backgroundColor: '#fff'
            }}
          />
          <Button
            variant="contained"
            color="primary"
            size="small"
            disabled={state.isLoading || userInput.trim() === ""}
            onClick={handleSendMessage}
            startIcon={state.isLoading ? <LoaderPinwheel className="animate-spin" size={18} /> : <Send size={18} />}
            sx={{
              borderRadius: '20px',
              padding: '10px 16px',
              backgroundColor: '#7140bf',
              '&:hover': {
                backgroundColor: '#007bb5',
              },
              '&:disabled': {
                backgroundColor: '#e0cdf8',
              },
            }}
          >
            send
          </Button>
        </Box>
      </div>
    </form>
  );
};

export default MessageInput;
