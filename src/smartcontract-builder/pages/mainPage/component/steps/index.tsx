import React, { useMemo, useState, useCallback } from "react";
import { CheckIcon } from "lucide-react";

import useContract from "../../../../hooks/contract";
import useWorkflow from "../../../../hooks/workflow";
import "./index.scss";
import { createNotification } from "utils";

const Steps = () => {
  const { isFinalStep } = useContract() as UseContractReturn;
  const { workflow } = useWorkflow() as UseWorkflowReturn;

  const steps: any = useMemo(() => {
    if (!workflow) return [];
    return workflow.assistors.map((assistor) => assistor.name);
  }, [workflow]);

  return (
    <div className="container w-full pt-14 md:pt-0 pb-3 place-content-center flex overflow-auto ">
      {steps.map((step: string, index: number) => (
        <div className="flex gap-3 items-center w-full" key={index}>
          <Step
            totalSteps={steps.length}
            step={step}
            index={index}
            key={index}
          />
          <hr className="hidden lg:block w-[70px] border-primary" />
        </div>
      ))}
      {
        steps.length > 0 &&
        <FinalStep stepId={steps.length} />
      }
    </div>
  );
};

const Step = ({
  step,
  index,
}: {
  totalSteps: number;
  step: string;
  index: number;
}) => {
  const { stepId, isFinalStep, changeStepId } = useContract();

  const changeStep = useCallback(() => {
    if (changeStepId(index)) {
      createNotification("info", "Step changed");
    } else {
      createNotification("error", "There are no messages in this step");
    } 
  }, [changeStepId, index]);

  const isActive = useMemo(
    () => stepId === index && !isFinalStep,
    [stepId, isFinalStep, index]
  );

  const isCompleted = isFinalStep || stepId > index;
  const stepNumber = index + 1;

  return (
    <div
      className="text-center flex flex-col items-center h-full w-full max-w-[160px]"
      onClick={changeStep}
    >
      <div
        className={`${isCompleted || isActive ? "bg-purple-600 text-white" : "bg-white"
          } w-7 h-7 text-xs sm:text-sm sm:w-10 sm:h-10 grid cursor-pointer place-content-center mx-auto rounded-full mb-3`}
        data-state={isActive}
      >
        {isCompleted ? <CheckIcon className="w-4 h-4" /> : `0${stepNumber}`}
      </div>
      <span className="text-[10px] sm:text-xs uppercase tracking-wider">
        {step}
      </span>
    </div>
  );
};

const FinalStep = ({ stepId }: { stepId: number }) => {
  const { isFinalStep, changeToFinalStep } = useContract();
  let stepNumber = Number(stepId) + 1;

  return (
    <div
      className="text-center w-full flex flex-col h-full items-center justify-between max-w-[160px]"
      onClick={() => changeToFinalStep()}
    >
      <div
        className={`${isFinalStep ? "bg-purple-600 text-white" : "bg-white"
          } w-7 h-7 text-xs sm:text-base sm:w-10 sm:h-10 grid cursor-pointer place-content-center mx-auto rounded-full mb-3 `}
        data-state={isFinalStep}
      >
        0{stepNumber}
      </div>
      <span className="text-[11px] sm:text-sm">RESULT</span>
    </div>
  );
};

export default Steps;
