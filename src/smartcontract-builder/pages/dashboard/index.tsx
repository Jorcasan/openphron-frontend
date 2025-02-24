import React, { useContext, useEffect } from "react";
import useCost from "../../hooks/cost";
import WorkflowSteps from "./component/workFlowSteps";
import UpgradeModal from "../mainPage/component/upgrade";
import "./index.scss";
import useAuth from "smartcontract-builder/hooks/auth";
import { useNavigate } from "react-router-dom";
import { ContractContext } from "../../../smartcontract-builder/context";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import "./index.scss";

const Dashboard = () => {
  const { upgradeModalVisible, closeUpgradeModal } = useCost();
  const { update } = useContext(ContractContext) as ContractContextValue;
  const { isAuth } = useAuth();
  const navigator = useNavigate();

  useEffect(() => {
    if (!isAuth) {
      navigator("/");
    }
    update({
      chatMode: "2",
      isUserSelectedChatMode: true,
    });
  }, [isAuth]);

  return (
    <div className="w-full">
      {upgradeModalVisible && (
        <UpgradeModal visible={true} onClose={closeUpgradeModal} />
      )}
      <WorkflowSteps />
    </div>
  );
};

export default Dashboard;