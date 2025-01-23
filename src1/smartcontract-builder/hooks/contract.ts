import { useContext, useMemo } from 'react';
import { ContractContext } from '../context';
import serverProvider from '../service/server';
import useContracts from './contracts';
import { useAccount } from 'wagmi';
import useWorkflow from './workflow';

const useContract = () => {
    const { address } = useAccount();
    const { state, update } = useContext(ContractContext) as ContractContextValue;
    const { updateContracts }: any = useContracts();
    const { workflow } = useWorkflow();

    const currentContract: any = useMemo(() => {
        if (state.contracts.length === 0) return null;
        return state.contracts[state.contractId];
    }, [state.contractId, state.contracts])

    const currentMessages = useMemo(() => {
        if (!currentContract || !currentContract.steps[state.stepId]) return { history: [] };
        return currentContract.steps[state.stepId];
    }, [state.stepId, currentContract])

    const results: any[] = useMemo(() => {
        if (!currentContract) return [];
        if (!workflow) return [];
        return currentContract.steps.map((step: Step, index: number) => ({
            name: workflow.assistors[index].name,
            content: step.result
        }));
    }, [currentContract, workflow]);

    const contractCode: string = useMemo(() => {
        if (results.length < 3) return "";
        return results[2].content;
    }, [results])

    const createContract = async (idea: string) => {
        update({ isLoading: true });
        let data = {
            userAddress: address,
            initMessage: idea,
        }
        let contract = await serverProvider.createContract(data);
        update({ contracts: [...state.contracts, contract] });
        update({ contractId: state.contracts.length });

        update({ isLoading: false });
        return contract
    }

    const sendMessage = async (_id: string, message: string, stepId: number) => {
        const data = {
            _id,
            stepId: !stepId ? state.stepId : stepId,
            content: message
        }
        _addMessage({ role: "user", content: message })

        const botResponse = await serverProvider.sendMessage(data);
        _addMessage(botResponse)
    }

    const _addMessage = (message: any) => {
        const contracts = [...state.contracts];
        contracts[state.contractId].steps[state.stepId].history.push(message);
        update({ contracts: contracts })
    }

    const approve = async () => {
        update({ isLoading: true });
        const result = await _saveResult();

        if (state.stepId === currentContract.steps.length - 1) {
            update({ isFinalStep: true });
            updateContracts(address);
            update({ isLoading: false });
            return;
        }

        update({ stepId: state.stepId + 1 });
        await sendMessage(currentContract._id, result, state.stepId + 1);
        updateContracts(address);
        update({ isLoading: false, isUserActive: false });
    }

    const _saveResult = async () => {
        const data = {
            _id: currentContract._id,
            stepId: state.stepId
        }
        const result = await serverProvider.saveResult(data);
        return result;
    }

    const changeStepId = (id: number) => {
        update({
            stepId: id, isFinalStep: false, isUserActive: true
        });
    }

    const changeToFinalStep = () => {
        update({ isFinalStep: true });
    }

    const deleteContract = async (id) => {
        let userCheck = window.confirm("Delete???");
        if (userCheck) {
            let _id = state.contracts[id]._id;
            const result = await serverProvider.deleteContract(_id);
            await updateContracts(address);
        }
    }

    const compileContract = async (contractCode: string): Promise<any> => {
        if (!contractCode) return null;
        let reply = await serverProvider.compileContract(contractCode);
        if (!reply.success) return null;
        return reply;
    }



    return {
        currentMessages,
        currentContract,
        stepId: state.stepId,
        isFinalStep: state.isFinalStep,
        results,
        contractCode,
        createContract,
        sendMessage,
        approve,
        changeStepId,
        changeToFinalStep,
        deleteContract,
        compileContract
    }
}
export default useContract;