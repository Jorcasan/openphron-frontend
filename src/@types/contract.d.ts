// Define the shape of your state
interface ContractState {
    address: string;
    stepId: number;
    isFinalStep: boolean;
    contractId: number;
    contracts: Contract[]; // Replace with a more specific type if available
    workflows: Workflow[]; // Replace with a more specific type if available
    workflowId: number;
    isLoading: boolean;
    isUserActive: boolean;
    isUpgradeModalVisible: boolean; 
    someOracles: Oracle[];
    total_token: number;
    isAuth:boolean
}

interface DeployedContract {
    address: string;
    contract: any;
    abi: any;
    constructorValues: any;
    timestamp: string;
}

// Define the shape of the context value
interface ContractContextValue {
    state: ContractState;
    update: (newState: Partial<isUserActive>) => void;
}

interface Workflow {
    id: string;
    name: string;
    assistors: Assistor[];
}

interface Assistor {
    name: string;
    instruction: string;
    result_instruction: string;
    minChatCount: number;
    isAuto: boolean;
    action: boolean;
}

interface Contract {
    _id: string;
    name: string;
    steps: Step[];
}


interface Step {
    history: Message[];
    result: Result;
}

interface Result {
    name: string;
    content: string;
}

interface Message {
    role: string;
    content: string;
}

interface UseContractReturn {
    currentContract: Contract;
    currentMessages: Step;
    stepId: number;
    isFinalStep: boolean;
    createContract: (idea: string) => Promise<Contract>;
    sendMessage: (_id: string, message: string, stepId?: number) => Promise<void>;
    approve: () => Promise<void>;
    changeStepId: (id: number) => void;
    changeToFinalStep: () => void;
}

interface UseContractsReturn {
    contractId: number;
    contracts: Contract[];
    updateContracts: (address: string) => Promise<void>;
    schangeContractendMessage: (_id: number) => Promise<void>;
}

interface UseWorkflowReturn {
    workflow: Workflow;
    updateWorkflow: () => void;
}
