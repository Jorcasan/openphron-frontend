import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import useContract from "../../../../hooks/contract";
import LoadingButton from "../../../../components/buttons";
import { useAddress } from "@thirdweb-dev/react";
import "./index.scss";
import { Button } from "../../../../../components/ui/button";
import { Textarea } from "../../../../../components/ui/textarea";

const WorkflowSteps: React.FC = () => {
  const address = useAddress();
  const navigate = useNavigate();
  const [idea, setIdea] = useState("");
  const { createContract } = useContract();

  const createIdea = async () => {
    if (!idea.trim()) {
      return;
    }
    if (!address) {
      alert("You must connect!");
      return;
    }
    await createContract(idea);
    navigate(`/agent`);
  };

  // const handleKeyDown = (
  //   e: React.KeyboardEvent<HTMLTextAreaElement | HTMLInputElement>
  // ) => {
  //   if (e.key === "Enter" && !e.shiftKey) {
  //     e.preventDefault(); // Prevents a new line from being added
  //     console.log("Enter key pressed");
  //     createIdea();
  //   }
  // };

  return (
    <div className="container mt-10 w-full glassy-background p-6 rounded-md">
      <div className="bg-white rounded-lg">
        <Textarea
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          // onKeyDown={handleKeyDown}
          placeholder="Input new idea..."
          className="placeholder:text-black/20 min-h-[100px]"
        />
      </div>
      <div className="text-center mt-4">
        {/* <LoadingButton onClick={createIdea} className="create-button">
        </LoadingButton> */}
        <Button size="lg" className="text-lg" onClick={createIdea}>
          Create
        </Button>
      </div>
    </div>
  );
};

export default WorkflowSteps;
