import React, { useEffect, useState } from "react";

import useContract from "../../../../hooks/contract";
import { getConstructorInfo } from "../../../../utils/deploy";
import DeployedContracts from "./contractFunctions";
import DeployContract from "./deploy";
import "./index.scss";

function ActionNode() {
  const [abi, setAbi] = useState<any>(null);
  const [bytecode, setBytecode] = useState<string>("");
  const { contractCode, compileContract } = useContract();
  const [constructorInfo, setConstructorInfo] = useState<any[]>([]);
  const [contract, setContract] = useState<any>(null);
  const [error, setError] = useState<string>("");

  const compile = async () => {
    try {
      const result = await compileContract(contractCode);
      if (!result) return;
      if (result.error) {
        console.log("compile-error: ", result.error);
        setError(result.error);
        return;
      }

      setAbi(result.abi);
      setBytecode(result.bytecode);
      setConstructorInfo(getConstructorInfo(result.abi));
    } catch (error) {
      console.error('Compilation failed:', error);
    }
  };

  useEffect(() => {
    compile();
  }, []);

  return (
    <div className="flex flex-col action-node">
      {error && <p className="text-red-500 text-center">{error}</p>}
      {bytecode && (
        <DeployContract
          constructorInfo={constructorInfo}
          abi={abi}
          bytecode={bytecode}
          setContract={setContract}
        />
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
