import { useMemo } from "react";
import { ethers } from "ethers";

import serverProvider from "AImarketplace/service/serverProvider";
import { marketplaceContract } from "AImarketplace/blockchain";
import { useGlobalContext } from "AImarketplace/context";
import { useEthersSigner } from "utils/useSigner";
import useQuestions from "./useQuestions";

const useOracle = (): UseOracleReturn => {
    const { state, update } = useGlobalContext() as OracleContextValue;
    const { updateQuestions } = useQuestions() as UseQuestionsReturn;
    const { signer } = useEthersSigner();

    const oracle: any = useMemo(() => {
        const _oracle = state.oracles.find(oracle => oracle.id === state.oracleId);
        if (state.oracles.length === 0 || !_oracle) return "";
        return _oracle;
    }, [state.oracles, state.oracleId]);

    const subscribe = async (data: any) => {
        const { oracleId, userContract, price, expire, owner, signature } = data;

        if (!signer || !oracle) return;
        try {
            const tx = await marketplaceContract.connect(signer).subscribe(
                oracleId,
                userContract,
                price,
                expire,
                owner,
                signature,
                {
                    value: ethers.utils.parseUnits(String(price))
                });
            await tx.wait();
        } catch (error) {
            console.error("Subscription failed:", error);
        }
    };

    const updateQuestion = async (data: any): Promise<void> => {
        try {
            await serverProvider.updateQuestion(data);
            const result = await updateQuestions();
        } catch (error: any) {
            console.error("updateQuestionError: ", error.message);
        }
    };

    const changeOracleId = async (oracleId: string | null) => {
        update({ oracleId });
    };

    return {
        oracleId: state.oracleId,
        oracle,
        subscribe,
        updateQuestion,
        changeOracleId
    };
};

export default useOracle;