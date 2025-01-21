import React from "react";

import AILibraryGrid from "./component/aiLibraryGrid";
import WorkflowSteps from "./component/workFlowSteps";
import "./index.scss";
import Header from "../../components/header";
import { WordByWordTypewriter } from "../../../components/ui/typewriter-effect";
import "./index.scss";

const Dashboard = () => {
  return (
    <div className="w-full">
      <section className="p-4 md:p-6 mt-4">
        <AILibraryGrid />
        <WorkflowSteps />
      </section>
    </div>
  );
};

export default Dashboard;
