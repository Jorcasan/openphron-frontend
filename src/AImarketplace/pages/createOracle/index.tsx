import React, { useState } from "react";

import useOracles from "../../hooks/useOracles";
import "./index.scss";
import Sidebar from "./components/sidebar";
import MainPanel from "./components/mainPan";
import CreatePanel from "./components/createPanel";
import { useLocation } from "react-router-dom";
import Header from "../../../smartcontract-builder/components/header";

const CreateOracle = () => {
  const { oracles } = useOracles();

  const [oracleId, setOracleId] = useState<string | null>(null);
  const oracle = oracles.find((oracle) => oracle.id == oracleId);

  return (
    <>
      <Sidebar setOracleId={setOracleId} />
      <div className="w-full">
        <Header />
        <div className="pt-10">
          {oracleId === null ? <CreatePanel /> : <MainPanel oracle={oracle} />}
        </div>
      </div>
    </>
  );
};

export default CreateOracle;
