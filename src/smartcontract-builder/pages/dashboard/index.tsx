import React, { useEffect } from "react";
import useCost from "../../hooks/cost";
import AILibraryGrid from "./component/aiLibraryGrid";
import WorkflowSteps from "./component/workFlowSteps";
import UpgradeModal from "../mainPage/component/upgrade";
import "./index.scss";
import useAuth from "smartcontract-builder/hooks/auth";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const { upgradeModalVisible, closeUpgradeModal } = useCost();
  const { isAuth } = useAuth();
  const navigator = useNavigate();

  useEffect(() => {
    if (!isAuth) {
      navigator("/");
    }
  }, [isAuth]);

  return (
    <div className="w-full">
      {upgradeModalVisible && (
        <UpgradeModal visible={true} onClose={closeUpgradeModal} />
      )}
      <section className="p-4 md:p-6 mt-4">
        {/* <AILibraryGrid /> */}
        <div className="subscribeButton"></div>
        <WorkflowSteps />
      </section>
    </div>
  );
};

export default Dashboard;
