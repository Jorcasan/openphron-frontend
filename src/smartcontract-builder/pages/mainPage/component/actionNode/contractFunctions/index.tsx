import React, { useEffect, useMemo, useState } from "react";
import "./index.scss";
import ContractFunctions from "./contractFuctions";
import useToDeployContract from "../../../../../hooks/deploy";
// import { Button } from "@mui/material";
import {
  Close,
  CopyAll,
  KeyboardArrowDown,
  KeyboardArrowRight,
  Done,
} from "@mui/icons-material";
import { Button } from "../../../../../../components/ui/button";

function DeployedContracts({ contract }) {
  const { getDeployedContracts } = useToDeployContract();
  const deployedContracts: DeployedContract[] | any = useMemo(() => {
    return getDeployedContracts();
  }, [contract]);

  return (
    <div className="max-w-[500px] mx-auto deployed-contracts">
      <h2>Deployed Contracts</h2>
      <div className="deployed-contract-list">
        {deployedContracts.map((contract, index) => (
          <EachContract
            contractInStorage={contract}
            key={index}
            index={index}
          />
        ))}
      </div>
    </div>
  );
}

const EachContract = (props) => {
  const { contractInStorage, index } = props;
  const [selectedContract, setSelectedContract] = useState(false);
  const [copied, setCopied] = useState(false);
  const { deleteContract } = useToDeployContract();

  const selectContract = () => setSelectedContract((prev) => !prev);

  const copyAddress = () => {
    navigator.clipboard.writeText(contractInStorage.address);
    setCopied(true);
  };

  useEffect(() => {
    if (!copied) return;
    setTimeout(() => {
      setCopied(false);
    }, 2000);
  }, [copied]);

  return (
    <div key={index} className="deployed-contract">
      <Button variant="outline">
        {selectedContract ? (
          <KeyboardArrowDown className="icon" />
        ) : (
          <KeyboardArrowRight className="icon" />
        )}
        <span onClick={selectContract}>
          Address:{contractInStorage.address}
        </span>
        {!copied ? (
          <CopyAll className="icon" onClick={copyAddress} />
        ) : (
          <Done className="icon" />
        )}
        <Close className="icon" onClick={() => deleteContract(index)} />
      </Button>
      {selectedContract && (
        <ContractFunctions
          contractInStorage={contractInStorage}
          abi={contractInStorage.abi}
        />
      )}
    </div>
  );
};

export default DeployedContracts;
