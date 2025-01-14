// Define the shape of your state
interface OracleState {
  oracles: Oracle[];
  questions: Question[];
  isLoadingOracle: boolean;
  someOracles: oracle[];
}


interface OracleContextValue {
  state: OracleState;
  update: (newState: Partial<OracleState>) => void;
}

interface Oracle {
  id: string;
  name: string;
  description: string;
  subscriptionPrice: number;
  owner: string
}

interface Question {
  id: string;
  oracleId: string;
  question: string;
  answer: string;
}

interface SubScription {
  user: string;
  oracleId: string;
  userContract: string;
  expire: string;
}



interface UseOracleReturn {
  oracle: Oracle | undefined;
  subscribe: (userContract: string) => Promise<void>;
  addQuestion: (question: string, answer: string) => Promise<void>;
  updateQuestion: (questionId: string, answer: string) => Promise<void>;
}

interface UseOraclesReturn {
  oracles: Oracle[] | undefined;
  updateOracles: () => Promise<any>;
  createOracle: () => (name: string, description: string, price: number) => Promise<void>
}

interface UseQuestionsReturn {
  questions: Question[] | undefined;
  updateQuestions: () => Promise<void>;
  questionForOracle: (oracle_id: string) => Question[];
}

interface UseSubScriptionReturn {
  getSubscriptionForOracle: (oracle_id: string) => Promise<SubScription[]>;
  getSubscriptionForUser: () => Promise<SubScription[]>;
}


