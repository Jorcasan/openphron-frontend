import React, { useMemo } from "react";
import './index.scss'
import useContract from "../../../../hooks/contract";
import useWorkflow from "../../../../hooks/workflow";



const Steps = () => {
    const { workflow } = useWorkflow() as UseWorkflowReturn;

    const steps: any = useMemo(() => {
        if (!workflow) return [];
        return workflow.assistors.map(assistor => assistor.name);
    }, [workflow]);

    return (
        <div className="steps">
            {
                steps.map((step: string, index: number) => <Step step={step} index={index} key={index} />)
            }
            <FinalStep stepId={steps.length} />
        </div>
    );
};

const Step = ({ step, index }: { step: string, index: number }) => {
    const { stepId, isFinalStep, changeStepId } = useContract() as UseContractReturn;
    const isActive = useMemo(() => stepId === index && !isFinalStep, [stepId, isFinalStep, index]);
    let stepNumber = Number(index) + 1;
    return (
        <div className="circle" onClick={() => changeStepId(index)} >
            <div className="number" data-state={isActive} >{stepNumber}</div>
            <span>{step}</span>
        </div>
    )
}

const FinalStep = ({ stepId }: { stepId: number }) => {
    const { isFinalStep, changeToFinalStep } = useContract();
    let stepNumber = Number(stepId) + 1;

    return (
        <div className="circle" onClick={() => changeToFinalStep()} >
            <div className="number" data-state={isFinalStep} >{stepNumber}</div>
            <span>Result</span>
        </div>
    )
}

export default Steps;
