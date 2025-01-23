import { useContext, useMemo } from "react";
import { ContractContext } from "../context";
import serverProvider from "../service/server";

const useWorkflow = () => {
    const { state, update } = useContext(ContractContext) as ContractContextValue;

    const updateWorkflow = async () => {
        try {
            const workflows: Workflow[] | any = await serverProvider.getWorkflows();
            if (workflows.verifyError) throw new Error(workflows.verifyError);
            update({ workflows });
        } catch (error: any) {
            console.log("updateWorkflowError: ", error.message);
        }
    };

    const workflow = useMemo<Workflow | undefined>(() => {
        if (state.workflows.length === 0) return undefined;
        return state.workflows[state.workflowId];
    }, [state.workflowId, state.workflows]);

    return { workflow, updateWorkflow };
};

export default useWorkflow;
