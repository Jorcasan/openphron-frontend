import { useContext } from "react";

import serverProvider from "smartcontract-builder/service/server";
import { ContractContext } from "smartcontract-builder/context";

const useContracts = () => {
  const { state, update } = useContext(ContractContext) as ContractContextValue;

  const updateContracts = async () => {
    try {
      if (!state.isAuth) throw new Error("Please sign in!");
      const contracts = await serverProvider.getContracts();
      // Only set chatMode if it hasn't been set yet or no user selection
      if (!state.chatMode || !state.isUserSelectedChatMode) {
        update({
          contracts: contracts,
          chatMode: contracts[0]?.workflowId,
          isUserSelectedChatMode: false,
        });
      } else {
        update({ contracts: contracts });
      }
      //update({ chatMode: contracts[0]?.workflowId });
    } catch (error: any) {
      update({ contracts: [] });
      console.log("updateContractsError: ", error.message);
    }
  };

  const changeContract = (id: number) => {
    update({ contractId: id, stepId: 0, isFinalStep: false });

    // const selectedContract = state.contracts.find(
    //   (contract) => contract. === id
    // );
    update({
      contractId: id,
      stepId: 0,
      isFinalStep: false,
      //    chatMode: selectedContract?.workflowId,
      isUserSelectedChatMode: false, // Reset the flag when contract is changed
    });
  };

  const setIsUserActive = (bool: boolean) => {
    update({ isUserActive: bool });
  };

  const setIsLoading = (bool: boolean) => {
    update({ isLoading: bool });
  };

  return {
    contractId: state.contractId,
    contracts: state.contracts,
    isLoading: state.isLoading,
    updateContracts,
    changeContract,
    setIsUserActive,
    setIsLoading,
  };
};

export default useContracts;
