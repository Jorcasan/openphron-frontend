import { useContext, useState } from "react";
import { LoaderPinwheel, Send } from "lucide-react";
import { TextField, Button, Box } from "@mui/material";

import useContracts from "smartcontract-builder/hooks/contracts";
import { ContractContext } from "smartcontract-builder/context";
import useContract from "smartcontract-builder/hooks/contract";

const ChatInput = ({ isAvailableToShowMessage }: { isAvailableToShowMessage: boolean }) => {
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

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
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
    <>
      {
        isAvailableToShowMessage && (
          <Box
            component="div"
            sx={{
              position: 'fixed',
              bottom: 15,
              left: '60%',
              transform: 'translateX(-60%)',
              width: 'calc(70% - 242px)',
              borderRadius: '20px',
              padding: '0.5rem 1rem',
              backgroundColor: '#ffffff',
              zIndex: 10,
              boxShadow: '0 -1px 5px rgba(0, 0, 0, 0.1)',
              borderTop: '1px solid #e0e0e0',
            }}
          >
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
                  borderRadius: '20px',
                  '& .MuiOutlinedInput-root': {
                    '& fieldset': {
                      borderColor: '#e0e0e0',
                    },
                    '&:hover fieldset': {
                      borderColor: '#7140bf',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#7140bf',
                    },
                  },
                }}
              />
              <Button
                variant="contained"
                color="primary"
                disabled={state.isLoading || userInput.trim() === ""}
                onClick={handleSendMessage}
                startIcon={state.isLoading ? <LoaderPinwheel className="animate-spin" /> : <Send />}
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
                Send
              </Button>
            </Box>
          </Box>
        )
      }
    </>
  );
};

export default ChatInput;