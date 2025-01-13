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
      <div className="w-full">
        <Header />

        <div className="max-w-[1390px] px-4 xl:px-0 flex mx-auto pt-4">
          <Sidebar setOracleId={setOracleId} />
          <div className="w-full pt-10">
            {oracleId === null ? (
              <CreatePanel />
            ) : (
              <MainPanel oracle={oracle} />
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default CreateOracle;
