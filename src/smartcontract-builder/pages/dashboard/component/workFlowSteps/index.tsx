import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAccount } from "wagmi";
import useContract from "../../../../hooks/contract";
import LoadingButton from "../../../../components/buttons";
import { Textarea } from "../../../../../components/ui/textarea";
import { IsTokenError } from "../../../../utils";
import useCost from "../../../../hooks/cost";
import "./index.scss";

const WorkflowSteps: React.FC = () => {
  const { address } = useAccount();
  const navigate = useNavigate();
  const [idea, setIdea] = useState("");
  const { createContract } = useContract();
  const { subscribeToken, openUpgradeModal } = useCost();

  console.log("address", address);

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
    <div className="container mt-10 w-full shadow-md bg-white p-6 rounded-md">
      <div className="bg-white rounded-lg">
        <Textarea
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          placeholder="Input new idea..."
          className="placeholder:text-black/20 min-h-[100px]"
          onKeyDown={handleKeyDown}
        />
      </div>
      {/* <span className="sub-icon" onClick={openUpgradeModal}>
        🚀
      </span> */}
      <div className="text-center mt-4">
        <LoadingButton onClick={createIdea} className="w-full create-button">
          Create
        </LoadingButton>
      </div>
    </div>
  );
};

export default WorkflowSteps;
