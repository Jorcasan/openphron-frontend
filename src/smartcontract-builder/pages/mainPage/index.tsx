import React, { useContext } from "react";
import useContract from "../../hooks/contract";
import { GlobalContext } from "../../context";
import Loader from "../../components/loader";
import ResultPage from "./component/result";
import SideBar from "./component/sidebar";
import Steps from "./component/steps";
import Chat from "./component/chat";
import "./index.scss";

const MainPage = () => {
  const { isFinalStep } = useContract();
  const { state } = useContext(GlobalContext) as ContractContextValue;


  return (
    <div className="main-container">
      {
        state.isLoading ? <Loader type={"normal"} /> : <></>
      }
      <SideBar />
      <div className="chat-container">
        <Steps />
        {isFinalStep ? <ResultPage /> : <Chat />}
      </div>
    </div>
  );
};

export default MainPage;
