import React, { useContext, useEffect, useRef, useState } from "react";

import { ContractContext } from "../../context";
import useContract from "../../hooks/contract";
import Loader from "../../components/loader";
import ResultPage from "./component/result";
import SideBar from "./component/sidebar";
import Steps from "./component/steps";
import Chat from "./component/chat";
import "./index.scss";
import UpgradeModal from "./component/upgrade";
import { Button } from "@mui/material";
import useCost from "../../hooks/cost";

const MainPage = () => {
  const { state } = useContext(ContractContext) as ContractContextValue;
  const { isFinalStep, results } = useContract();
  const { upgradeModalVisible, openUpgradeModal, closeUpgradeModal } = useCost();

  const content = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateMargin = () => {
      const sidebar = document.getElementById("agent-sidebar");

      if (sidebar && content.current) {
        content.current.style.marginLeft = `${sidebar.offsetWidth}px`;
      }
    };

    updateMargin();

    window.addEventListener("resize", updateMargin);

    return () => {
      window.removeEventListener("resize", updateMargin);
    };
  }, []);

  return (
    <div className="w-full">
      {/* {state.isLoading ? <Loader type={"normal"} /> : <></>} */}
      {
        upgradeModalVisible && <UpgradeModal visible={true} onClose={closeUpgradeModal} />
      }
      <div className=" max-w-[1390px] mx-auto px-4 xl:px-0 pt-5">
        <div className=" flex">
          <SideBar />

          <div ref={content} className="relative md:pl-4 w-full overflow-auto">
            <Steps />

            {isFinalStep ? <ResultPage results={results} /> : <Chat />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainPage;
