import useContract from "smartcontract-builder/hooks/contract";
import useWorkflow from "smartcontract-builder/hooks/workflow";
import ChatHistory from "./chathistory";
import ActionNode from "../actionNode";
import ChatInput from "./chatinput";
import "./index.scss";

const Chat = () => {
  const { workflow } = useWorkflow();
  const { stepId } = useContract();

  return (
    <div className="w-full">
      {workflow &&
        workflow.assistors[stepId] &&
        workflow.assistors[stepId].action ? (
        <ActionNode />
      ) : (
        <>
          <ChatHistory />
          <ChatInput />
        </>
      )}
    </div>
  );
};

export default Chat;
