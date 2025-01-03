import React, { useMemo } from "react";
import "./index.scss";
import useContract from "../../../../hooks/contract";
import useWorkflow from "../../../../hooks/workflow";

const Steps = () => {
  const { workflow } = useWorkflow() as UseWorkflowReturn;

  const steps: any = useMemo(() => {
    if (!workflow) return [];
    return workflow.assistors.map((assistor) => assistor.name);
  }, [workflow]);

  return (
    <div className="container w-full place-content-center xl:flex grid grid-cols-3 px-10 gap-6 mt-6">
      {steps.map((step: string, index: number) => (
        <Step step={step} index={index} key={index} />
      ))}
      <FinalStep stepId={steps.length} />
    </div>
  );
};

const Step = ({ step, index }: { step: string; index: number }) => {
  const { stepId, isFinalStep, changeStepId } =
    useContract() as UseContractReturn;
  const isActive = useMemo(
    () => stepId === index && !isFinalStep,
    [stepId, isFinalStep, index]
  );
  let stepNumber = Number(index) + 1;

  return (
    <div
      className="text-center flex flex-col items-center justify-center w-full max-w-[160px]"
      onClick={() => changeStepId(index)}
    >
      <div
        className={`${
          isActive ? "bg-purple-600 text-white" : "bg-purple-100/60"
        } w-10 h-10 grid place-content-center mx-auto border-[3px] border-purple-600 rounded-full mb-3`}
        data-state={isActive}
      >
        {stepNumber}
      </div>
      <span className="text-sm">{step}</span>
    </div>
  );
};

const FinalStep = ({ stepId }: { stepId: number }) => {
  const { isFinalStep, changeToFinalStep } = useContract();
  let stepNumber = Number(stepId) + 1;

  return (
    <div
      className="text-center w-full flex flex-col items-center justify-center max-w-[160px]"
      onClick={() => changeToFinalStep()}
    >
      <div
        className={`${
          isFinalStep ? "bg-purple-600 text-white" : "bg-purple-100/60"
        } w-10 h-10 grid place-content-center mx-auto border-[3px] border-purple-600 rounded-full mb-3`}
        data-state={isFinalStep}
      >
        {stepNumber}
      </div>
      <span className="text-sm">Result</span>
    </div>
  );
};

export default Steps;
