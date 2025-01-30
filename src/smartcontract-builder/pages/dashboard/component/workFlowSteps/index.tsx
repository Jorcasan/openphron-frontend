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
    <div>
      <h2 className="text-center text-2xl font-bold mb-4">
        What can I do for you?
      </h2>
      <div className="max-w-[700px] rounded-[50px] mx-auto w-full shadow-md bg-gray-50 p-6">
        <div className="bg-white rounded-lg">
          <Textarea
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            placeholder="Input new idea..."
            className="placeholder:text-black/70 p-5 rounded-[40px] border-0 focus:ring-0 focus:outline-none  bg-gray-50 min-h-[100px]"
            onKeyDown={handleKeyDown}
          />
        </div>
        {/* <span className="sub-icon" onClick={openUpgradeModal}>
        🚀
      </span> */}
        <div className="text-center flex justify-end mt-4">
          <LoadingButton
            onClick={createIdea}
            className="rounded-full p-4 create-button"
          >
            Create
          </LoadingButton>
        </div>
      </div>
    </div>
  );
};

export default WorkflowSteps;
