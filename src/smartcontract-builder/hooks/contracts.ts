import { useContext } from "react";
import { ContractContext } from "../context";
import serverProvider from "../service/server";

const useContracts = () => {
    const { state, update } = useContext(ContractContext) as ContractContextValue;

    const updateContracts = async (address: string) => {
        try {
            if (!address) return;
            const contracts = await serverProvider.getContracts();
            if (contracts.verifyError) throw new Error(contracts.verifyError);
            update({ contracts: contracts });
        } catch (error: any) {
            update({ contracts: [] });
            console.log("updateContractsError: ", error.message);
        }
    }

    const changeContract = (id: number) => {
        update({ contractId: id, stepId: 0, isFinalStep: false })
    }

    const isUserActive = (bool: boolean) => {
        update({ isUserActive: bool });
    }

    const isLoading = (bool: boolean) => {
        update({ isLoading: bool });
    }

    return {
        contractId: state.contractId,
        contracts: state.contracts,
        updateContracts,
        changeContract,
        isUserActive,
        isLoading
    };
}

export default useContracts;