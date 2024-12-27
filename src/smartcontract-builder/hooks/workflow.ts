import { useContext, useMemo } from "react";
import { GlobalContext } from "../context"; 
import serverProvider from "../service/server";



const useWorkflow = () => {
    const { state, update } = useContext(GlobalContext) as ContractContextValue;

    const updateWorkflow = async () => {
        const workflows: Workflow[] = await serverProvider.getWorkflows();
        update({ workflows });
    };

    const workflow = useMemo<Workflow | undefined>(() => {
        if (state.workflows.length === 0) return undefined;
        return state.workflows[state.workflowId];
    }, [state.workflowId, state.workflows]);

    return { workflow, updateWorkflow };
};

export default useWorkflow;
