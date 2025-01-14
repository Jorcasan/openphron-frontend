import React, { useMemo } from "react";
import "./index.scss";
import useContract from "../../../../hooks/contract";
import useWorkflow from "../../../../hooks/workflow";
import { CheckIcon } from "lucide-react";
import "./index.scss";

const Steps = () => {
  const { workflow } = useWorkflow() as UseWorkflowReturn;

  const steps: any = useMemo(() => {
    if (!workflow) return [];
    return workflow.assistors.map((assistor) => assistor.name);
  }, [workflow]);

  console.log("steps", steps);

  return (
    <div className="container w-full pt-14 md:pt-0 pb-3 place-content-center flex overflow-auto ">
      {steps.map((step: string, index: number) => (
        <div className="flex gap-3 items-center w-full">
          <Step
            totalSteps={steps.length}
            step={step}
            index={index}
            key={index}
          />
          <hr className="hidden lg:block w-[70px] border-primary" />
        </div>
      ))}

      <FinalStep stepId={steps.length} />
    </div>
  );
};

// const Step = ({ step, index }: { step: string; index: number }) => {
//   const { stepId, isFinalStep, changeStepId } =
//     useContract() as UseContractReturn;
//   const isActive = useMemo(
//     () => stepId === index && !isFinalStep,
//     [stepId, isFinalStep, index]
//   );
//   let stepNumber = Number(index) + 1;

//   return (
//     <div
//       className="text-center flex flex-col items-center justify-center w-full max-w-[160px]"
//       onClick={() => changeStepId(index)}
//     >
//       <div
//         className={`${
//           isActive ? "bg-purple-600 text-white" : "bg-white"
//         } w-10 h-10 text-sm grid cursor-pointer place-content-center mx-auto rounded-full mb-3`}
//         data-state={isActive}
//       >
//         0{stepNumber}
//       </div>
//       <span className="text-xs uppercase tracking-wider">{step}</span>
//     </div>
//   );
// };

const Step = ({
  totalSteps,
  step,
  index,
}: {
  totalSteps: number;
  step: string;
  index: number;
}) => {
  const { stepId, isFinalStep, changeStepId } = useContract();
  const isActive = useMemo(
    () => stepId === index && !isFinalStep,
    [stepId, isFinalStep, index]
  );
  const isCompleted = isFinalStep || stepId > index;
  const stepNumber = index + 1;

  return (
    <div
      className="text-center flex flex-col items-center h-full w-full max-w-[160px]"
      onClick={() => changeStepId(index)}
    >
      <div
        className={`${
          isCompleted || isActive ? "bg-purple-600 text-white" : "bg-white"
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
        className={`${
          isFinalStep ? "bg-purple-600 text-white" : "bg-white"
        } w-7 h-7 text-xs sm:text-base sm:w-10 sm:h-10 grid cursor-pointer place-content-center mx-auto rounded-full mb-3 `}
        data-state={isFinalStep}
      >
        {stepNumber}
      </div>
      <span className="text-[11px] sm:text-sm">Result</span>
    </div>
  );
};

export default Steps;
