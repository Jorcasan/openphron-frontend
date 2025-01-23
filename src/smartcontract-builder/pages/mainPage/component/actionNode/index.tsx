import React, { useEffect, useState } from "react";

import useContract from "../../../../hooks/contract";
import { getConstructorInfo } from "../../../../utils/deploy";
import DeployedContracts from "./contractFunctions";
import DeployContract from "./deploy";
import "./index.scss";

function ActionNode() {
  const [abi, setAbi] = useState(null);
  const [bytecode, setBytecode] = useState("");
  const { contractCode, compileContract } = useContract();
  const [constructorInfo, setConstructorInfo] = useState([]);
  const [contract, setContract] = useState(null);
  const [errorDetails, setErrorDetails] = useState(null);

  const compile = async () => {
    const result: any = await compileContract(contractCode);
    if (result?.error) {
      setErrorDetails(result.error);
    }
    setAbi(result.abi);
    setBytecode(result.bytecode);
    const _constructorInfo = getConstructorInfo(result.abi);
    setConstructorInfo(_constructorInfo);
  };

  useEffect(() => {
    compile();
  }, []);

  return (
    <div className="flex flex-col action-node">
      {bytecode && (
        <DeployContract
          constructorInfo={constructorInfo}
          abi={abi}
          bytecode={bytecode}
          setContract={setContract}
        />
      )}
      {errorDetails && (
        <h5 style={{ textAlign: 'center', color: 'red' }} >{errorDetails}</h5>
      )}
      {
        contract && (
          <DeployedContracts contract={contract} />
        )
      }
    </div>
  );
}

export default ActionNode;
