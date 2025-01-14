import React, { useContext, useEffect, useMemo, useState } from "react";
import useContract from "../../../../hooks/contract";
import useWorkflow from "../../../../hooks/workflow";
import { GlobalContext } from "../../../../context";
// import { Button } from "@/components/ui/button";
import { Button } from "../../../../../components/ui/button";
import { ContractContext } from "../../../../context";

// const ApprovePanel = () => {
//   const { state } = useContext(GlobalContext) as ContractContextValue;
//   const { stepId, currentMessages, approve } = useContract();
//   const { workflow } = useWorkflow();
//   const [autoApproveTime, setAutoApproveTime] = useState(15);

const ApprovePanel = () => {
  const { state } = useContext(ContractContext) as ContractContextValue;
  const { stepId, currentMessages, approve } = useContract();
  const { workflow } = useWorkflow();
  const [autoApproveTime, setAutoApproveTime] = useState(15);

  const isAvailableToApprove = useMemo(() => {
    if (state.isLoading) return false;
    if (!workflow) return false;
    if (currentMessages.history.length === 0) return false;

    const assistor = workflow.assistors[stepId];
    if (currentMessages.history.length >= assistor.minChatCount * 2)
      return true;
  }, [state.contracts, currentMessages, stepId, state.isLoading]);

  useEffect(() => {
    setAutoApproveTime((autoApproveTime) => (state.isLoading ? 100 : 20));
  }, [stepId, state.isLoading]);

  useEffect(() => {
    const interval = setInterval(() => {
      setAutoApproveTime((autoApproveTime) => {
        if (autoApproveTime <= 0) return 0;
        return autoApproveTime - 1;
      });
    }, 1000);
    return () => {
      clearInterval(interval);
    };
  }, []);

  const isAutoApprovable = useMemo(() => {
    if (state.isUserActive) return false;
    if (!workflow || workflow.assistors[stepId].isAuto == false) return false;
    if (state.isLoading) return false;
    return true;
  }, [autoApproveTime, state.isUserActive, workflow, state.isLoading]);

  useEffect(() => {
    if (!isAutoApprovable) return;
    if (autoApproveTime > 0) return;
    approve();
  }, [autoApproveTime, isAutoApprovable]);

  return (
    <>
      {!isAvailableToApprove ? (
        <></>
      ) : isAutoApprovable == true ? (
        <Button className="approve-button" onClick={approve}>
          Approve {autoApproveTime}
        </Button>
      ) : (
        <Button className="approve-button" onClick={approve}>
          Approve
        </Button>
      )}
    </>
  );
};

export default ApprovePanel;
