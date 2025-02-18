import { useMemo } from "react";
import { ethers } from "ethers";
import { useGlobalContext } from "../context";
import { marketplaceContract } from "../blockchain";
import useQuestions from "./useQuestions";
import { useEthersSigner } from "../../utils/useSigner";
import serverProvider from "../service/serverProvider";

const useOracle = (): UseOracleReturn => {
    const { state, update } = useGlobalContext() as OracleContextValue;
    const { updateQuestions } = useQuestions() as UseQuestionsReturn;
    const { signer } = useEthersSigner();

    const oracle: any = useMemo(() => {
        const _oracle = state.oracles.find(oracle => oracle.id === state.oracleId);
        if (state.oracles.length === 0 || !_oracle) return "";
        return _oracle;
    }, [state.oracles, state.oracleId]);

    const subscribe = async (userContract: string) => {
        console.log('value', ethers.utils.parseUnits(String(oracle.subscriptionPrice)));
        if (!signer || !oracle) return;
        try {
            const tx = await marketplaceContract.connect(signer).subscribe(state.oracleId, userContract, {
                value: ethers.utils.parseUnits(String(oracle.subscriptionPrice))
            });
            await tx.wait();
        } catch (error) {
            console.error("Subscription failed:", error);
        }
    };

    const addQuestion = async (question: string, answer: string) => {
        if (!signer) return;
        try {
            const tx = await marketplaceContract.connect(signer).addQuestion(state.oracleId, question, answer);
            await tx.wait();
            await updateQuestions();
        } catch (error) {
            console.error("Adding question failed:", error);
        }
    };

    // const updateQuestion = async (questionId: string, answer: string) => {
    //     if (!signer) return;
    //     try {
    //         console.log("updateQuestion", id, questionId, answer)
    //         const tx = await marketplaceContract.connect(signer).updateQuestion(id, questionId, answer);
    //         await tx.wait();
    //     } catch (error) {
    //         console.error("Updating question failed:", error);
    //     }
    // };


    const updateQuestion = async (data: any): Promise<void> => {
        try {
            await serverProvider.updateQuestion(data);
            const result = await updateQuestions();
        } catch (error: any) {
            console.error("updateQuestionError: ", error.message);
        }
    };

    const changeOracleId = async (oracleId: string | null) => {
        console.log("changeOracleId", oracleId);
        update({ oracleId });
    };

    return {
        oracleId: state.oracleId,
        oracle,
        subscribe,
        addQuestion,
        updateQuestion,
        changeOracleId
    };
};

export default useOracle;