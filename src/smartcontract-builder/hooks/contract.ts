import { useContext, useMemo } from 'react';
import { useAccount } from 'wagmi';

import { ContractContext } from '../context';
import serverProvider from '../service/server';
import useContracts from './contracts';
import useWorkflow from './workflow';
import useCost from './cost';
import { IsTokenError, tokenize } from '../utils';

const useContract = () => {
    const { address } = useAccount();
    const { state, update } = useContext(ContractContext) as ContractContextValue;
    const { updateContracts }: any = useContracts();
    const { workflow } = useWorkflow();
    const { getToken, reduceToken } = useCost()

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

    const testCode: string = useMemo(() => {
        if (results.length < 4) return "";
        return results[3].content;
    }, [results])

    const createContract = async (idea: string) => {
        try {
            update({ isLoading: true });
            let data = {
                userAddress: address,
                initMessage: idea,
            }
            let contract = await serverProvider.createContract(data);
            if (contract.verifyError) throw new Error(contract.verifyError);
            _addContract(contract);
            await getToken();
            update({ contractId: state.contracts.length, stepId: 0 });
            update({ isLoading: false });
            return contract;
        } catch (error: any) {
            update({ isLoading: false });
            console.log("createContractError: ", error.message);
        }
    }

    const sendMessage = async (_id: string, message: string, stepId: number) => {
        try {
            if (!_id || !message) return;
            const data = {
                _id,
                stepId: !stepId ? state.stepId : stepId,
                content: message
            }
            if(state.total_token < tokenize(message)) {
                update({ isUpgradeModalVisible: true });
                return false;
            }
            await reduceToken(tokenize(message));
            _addMessage({ role: "user", content: message })
            const botResponse = await serverProvider.sendMessage(data);

            if (botResponse.verifyError) throw new Error(botResponse.verifyError);
            if (IsTokenError(botResponse)) {
                update({ isUpgradeModalVisible: true });
                return false;
            }

            _addMessage(botResponse.responseMessage);
            await getToken();
            await updateContracts(address);

            return botResponse.responseMessage ? true : false;
        } catch (error: any) {
            console.log("sendMessageError: ", error.message);
        }
    }

    const _addMessage = (message: any) => {
        if (typeof message == 'string') return;
        const contracts = [...state.contracts];
        contracts[state.contractId].steps[state.stepId].history.push(message);
        update({ contracts: contracts })
    }

    const _addContract = (contract: Contract | string) => {
        if (typeof contract == 'string') return;
        update({ contracts: [...state.contracts, contract] });
    }

    const approve = async () => {
        try {
            update({ isLoading: true });
            const result = await _saveResult();

            if (result.verifyError) throw new Error(result.verifyError);
            if (IsTokenError(result)) {
                alert(result);
                update({ isLoading: false });
                return;
            }

            if (state.stepId === currentContract.steps.length - 1) {
                update({ isFinalStep: true });
                await updateContracts(address);
                update({ isLoading: false });
                return;
            }
            const response = await sendMessage(currentContract._id, result, state.stepId + 1);
            if (response) {
                update({ stepId: state.stepId + 1 });
            }
            update({ isLoading: false, isUserActive: !response });
        } catch (error: any) {
            update({ isLoading: false });
            console.log("approveError: ", error.message);
        }
    }

    const _saveResult = async () => {
        try {
            if (!currentContract) throw new Error("No contract");
            const data = {
                _id: currentContract._id,
                stepId: state.stepId
            }
            const result = await serverProvider.saveResult(data);
            return result;
        } catch (error: any) {
            console.log("saveResultError: ", error.message);
        }
    }

    const changeStepId = (id: number) => {
        if (id < 0 || currentContract.steps[id].history.length === 0) {
            alert("No message");
            return;
        };
        update({
            stepId: id, isFinalStep: false, isUserActive: true
        });
    }

    const changeToFinalStep = () => {
        if (!results[results.length - 2].content) {
            alert("No result");
            return;
        }
        update({ isFinalStep: true });
    }

    const deleteContract = async (id) => {
        try {
            if (!window.confirm("Delete???")) return;
            let _id = state.contracts[id]._id;
            const result = await serverProvider.deleteContract(_id);
            if (result.verifyError) throw new Error(result.verifyError);

            update({ contractId: id > 0 ? id - 1 : 0 });
            await updateContracts(address);
        } catch (error: any) {
            console.log("deleteContractError: ", error.message);
        }
    }

    const compileContract = async (contractCode: string): Promise<any> => {
        try {
            if (!contractCode) return null;
            let reply = await serverProvider.compileContract(contractCode);
            if (reply.verifyError) throw new Error(reply.verifyError);
            if (!reply.success) {
                console.log("compile-contract-error: ", reply.error);
                return { error: "There was some errors in your contract. Please try again!" };
            }
            return reply;
        } catch (error: any) {
            console.log("compile-contract-error: ", error.message);
        }
    }

    const testContract = async (): Promise<any> => {
        console.log("test start!")
        try {
            if (!testCode) throw new Error("TestScript is wrong!");
            update({ isLoading: true });
            let reply: any = await serverProvider.testContract(testCode);
            if (reply.verifyError) throw new Error(reply.verifyError);
            if (!reply.success) {
                console.log("test-error: ", reply);
                update({ isLoading: false });
                // return { error: "There was some errors in your testscript. Please try again!" };
                return reply;
            }
            update({ isLoading: false });
            return reply
        } catch (error: any) {
            update({ isLoading: false });
            console.log("test-error: ", error.message);
        }
    }



    return {
        currentMessages,
        currentContract,
        stepId: state.stepId,
        isFinalStep: state.isFinalStep,
        results,
        contractCode,
        testCode,
                createContract,
        sendMessage,
        approve,
        changeStepId,
        changeToFinalStep,
        deleteContract,
        compileContract,
        testContract
    }
}
export default useContract;