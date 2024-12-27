import React, { createContext, useState, ReactNode } from 'react';



// Create the context with a default value
export const GlobalContext = createContext<ContractContextValue | undefined>(undefined);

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
const ContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, setState] = useState<ContractState>(initState);

    const update = (newState: any) => {
        setState(prevState => ({ ...prevState, ...newState }));
    };

    return (
        <GlobalContext.Provider value={{ state, update }}>
            {children}
        </GlobalContext.Provider>
    );
};

export default ContextProvider;
