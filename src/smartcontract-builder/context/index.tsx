import React, { createContext, useState, ReactNode } from "react";

// Create the context with a default value
export const GlobalContext = createContext<ContractContextValue | undefined>(
  undefined
);

// Create the context with a default value
export const ContractContext = createContext<ContractContextValue | undefined>(
  undefined
);

const initState: ContractState = {
  address: "",
  stepId: 0,
  contractId: 0,
  contracts: [],
  workflows: [],
  workflowId: 0,
  isLoading: false,
  isFinalStep: false,
  isUserActive: true,
  someOracles: [],
};

// Define the context provider component
// const ContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
//   const [state, setState] = useState<ContractState>(initState);
const ContractContextProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [state, setState] = useState<ContractState>(initState);

  const update = (newState: any) => {
    setState((prevState) => ({ ...prevState, ...newState }));
  };

  return (
    <ContractContext.Provider value={{ state, update }}>
      {children}
    </ContractContext.Provider>
  );
};

export default ContractContextProvider;
