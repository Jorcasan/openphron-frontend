import { useEffect, useState } from "react";

import { getConstructorInfo } from "smartcontract-builder/utils/deploy";
import useContracts from "smartcontract-builder/hooks/contracts";
import useContract from "smartcontract-builder/hooks/contract";
import DeployedContracts from "./contractFunctions";
import DeployContract from "./deploy";
import ErrorPanel from "./errorPanel";
import "./index.scss";

function ActionNode() {
  const { compileContract } = useContract();
  const { setIsLoading, isLoading } = useContracts();

  const [abi, setAbi] = useState<any>(null);
  const [bytecode, setBytecode] = useState<string>("");
  const [constructorInfo, setConstructorInfo] = useState<any[]>([]);
  const [isDeployed, setIsDeployed] = useState<boolean>(false);
  const [error, setError] = useState<any>({ form: "compile", message: "" });
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const compile = async () => {
    try {
      console.log("compile...");
      setError({ form: "compile", message: "" });
      setIsModalOpen(true);
      setIsLoading(true);
      const result = await compileContract();

      if (!result) throw new Error("Server Error!");
      if (result.error) {
        setError({
          form: "compile",
          message: result.error,
        });
        return;
      }
      setAbi(result.abi);
      setBytecode(result.bytecode);
      setConstructorInfo(getConstructorInfo(result.abi));
      //   setIsDeployed(true);
      setIsModalOpen(false);
    } catch (error: any) {
      setIsModalOpen(false);
    } finally {
      setIsLoading(false);
      console.log("compile finished!");
    }
  };

  useEffect(() => {
    compile();
  }, []);

  return (
    <div className="flex flex-col action-node">
      <ErrorPanel
        errors={error}
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
      />
      {bytecode && (
        <DeployContract
          constructorInfo={constructorInfo}
          abi={abi}
          bytecode={bytecode}
          setIsDeployed={setIsDeployed}
        />
      )}
      {bytecode && <DeployedContracts isDeployed={isDeployed} />}
    </div>

    //open a branch
  );
}

export default ActionNode;