import React from "react";
import { Button } from "@mui/material";
import useCost from "../../hooks/cost";

import AILibraryGrid from "./component/aiLibraryGrid";
import WorkflowSteps from "./component/workFlowSteps";
import "./index.scss";

const Dashboard = () => {

  const { subscribeToken } = useCost();

  return (
    <div className="w-full">
      <section className="p-4 md:p-6 mt-4">
        <AILibraryGrid />
        <div className='subscribeButton'>
          <Button onClick={subscribeToken}>Subscribe</Button>
        </div>
        <WorkflowSteps />
      </section>
    </div>
  );
};

export default Dashboard;
