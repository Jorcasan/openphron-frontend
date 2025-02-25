import { useNavigate } from "react-router-dom";
import { useContext, useEffect } from "react";

import { ContractContext } from "smartcontract-builder/context";
import UpgradeModal from "../mainPage/component/upgrade";
import useCost from "smartcontract-builder/hooks/cost";
import useAuth from "smartcontract-builder/hooks/auth";
import WorkflowSteps from "./component/workFlowSteps";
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