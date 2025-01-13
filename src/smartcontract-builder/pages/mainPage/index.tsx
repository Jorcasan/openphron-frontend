import { useContext } from "react";
import useContract from "../../hooks/contract";
import { ContractContext } from "../../context";
import Loader from "../../components/loader";
import ResultPage from "./component/result";
import SideBar from "./component/sidebar";
import Steps from "./component/steps";
import Chat from "./component/chat";
import "./index.scss";

const MainPage = () => {
  const { state } = useContext(ContractContext) as ContractContextValue;
  const { isFinalStep, results } = useContract();

  return (
    <div className="main-container">
      {
        state.isLoading ? <Loader type={"normal"} /> : <></>
      }
      <SideBar />
      <div className="chat-container">
        <Steps />
        {isFinalStep ? <ResultPage results={results} /> : <Chat />}
      </div>
    </div>
  );
};

export default MainPage;
