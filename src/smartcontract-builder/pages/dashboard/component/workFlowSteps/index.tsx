import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAccount } from "wagmi";
import useContract from "../../../../hooks/contract";
import LoadingButton from "../../../../components/buttons";
import { Textarea } from "../../../../../components/ui/textarea";
import { IsTokenError } from "../../../../utils";
import useCost from "../../../../hooks/cost";
import { Button } from "../../../../../components/ui/button";
import "./index.scss";
import { MessageCircleMore } from "lucide-react";

const WorkflowSteps: React.FC = () => {
  const { address } = useAccount();
  const navigate = useNavigate();
  const [idea, setIdea] = useState("");
  const { createContract } = useContract();
  const { subscribeToken, openUpgradeModal } = useCost();

  const createIdea = async () => {
    if (!idea.trim()) {
      return;
    }
    if (!address) {
      alert("You must connect!");
      return;
    }
    const result = await createContract(idea);
    console.log("result: ", result);
    if (IsTokenError(result)) {
      alert(result);
      return;
    }
    navigate(`/agent`);
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLTextAreaElement | HTMLInputElement>
  ) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault(); // Prevents a new line from being added
      console.log("Enter key pressed");
      createIdea();
    }
  };

  return (
    <div className="w-full max-w-[700px] mx-auto p-4">
      <h2 className="text-center text-2xl md:text-3xl font-bold mb-4">
        Need a smart contract? <br />
        <span className="text-xl font-normal">
          Let AI handle the heavy lifting!
        </span>
      </h2>
      <div className="rounded-xl bg-white sm:rounded-[20px] w-full shadow-lg p-3">
        <div>
          <Textarea
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            placeholder="Share your idea!"
            className="placeholder:text-black/20 rounded-xl bg-[#E5E5FF]/50 p-3 border-0 focus:ring-0 focus:outline-none min-h-[100px] w-full resize-none"
            onKeyDown={handleKeyDown}
          />
          {/* <p className="text-sm text-black/60 p-4">
            openPhron can make mistakes. Check important info.
          </p> */}
        </div>
        <p className="text-sm text-center text-black/60 p-3">
          openPhron can make mistakes. Check important info.
        </p>
      </div>

      <div className="text-center flex justify-center mt-6">
        <Button
          size="lg"
          onClick={createIdea}
          className="px-5 py-3 w-full max-w-[240px] uppercase tracking-widest font-light rounded-full text-sm"
          asChild
        >
          <LoadingButton>
            <MessageCircleMore />
            Create
          </LoadingButton>
        </Button>
      </div>
    </div>
  );
};

export default WorkflowSteps;
