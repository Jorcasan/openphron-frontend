import { useEffect, useMemo, useState } from "react";

import { getConstructorInfo } from "smartcontract-builder/utils/deploy";
import useContracts from "smartcontract-builder/hooks/contracts";
import useContract from "smartcontract-builder/hooks/contract";
import DeployedContracts from "./contractFunctions";
import DeployContract from "./deploy";
import ErrorPanel from "./errorPanel";
import "./index.scss";
import Modal from "AImarketplace/components/modal";
import useToDeployContract from "smartcontract-builder/hooks/deploy";
import { useEthersSigner } from "utils/useSigner";
import { Button } from "@mui/material";

function ActionNode() {
  const { compileContract } = useContract();
  const { setIsLoading } = useContracts();
  const { currentContract } = useContract();
  const { getLatestDeployedContract } = useToDeployContract();

  const [error, setError] = useState<any>({ form: "compile", message: "" });
  const [constructorInfo, setConstructorInfo] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [isDeployed, setIsDeployed] = useState<boolean>(false);
  const [bytecode, setBytecode] = useState<string>("");
  const [abi, setAbi] = useState<any>(null);
  const [latestContract, setLatestContract] = useState<any>(null);

  useEffect(() => {
    const _latestContract = getLatestDeployedContract(currentContract.id);
    setLatestContract(_latestContract);
  }, [isDeployed])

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
      <DeployContract
        constructorInfo={constructorInfo}
        abi={abi}
        bytecode={bytecode}
        setIsDeployed={setIsDeployed}
        latestContract={latestContract}
      />
      <DeployedContracts isDeployed={isDeployed} />
    </div>
  );
}

export default ActionNode;