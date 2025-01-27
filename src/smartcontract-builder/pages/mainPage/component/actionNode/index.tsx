import { useEffect, useState } from "react";

import useContract from "../../../../hooks/contract";
import { getConstructorInfo } from "../../../../utils/deploy";
import DeployedContracts from "./contractFunctions";
import DeployContract from "./deploy";
import ErrorModal from "./errors/errorModal";
import useContracts from "../../../../hooks/contracts";
import "./index.scss";

function ActionNode() {
  const { contractCode, compileContract } = useContract();
  const [isLoading, setIsLoading] = useState(false);

  const [abi, setAbi] = useState<any>(null);
  const [bytecode, setBytecode] = useState<string>("");
  const [constructorInfo, setConstructorInfo] = useState<any[]>([]);
  const [contract, setContract] = useState<any>(null);
  const [error, setError] = useState<any>({ form: 'compile', message: '' });
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const compile = async () => {
    try {
      setIsModalOpen(true);
      setIsLoading(true);
      const result = await compileContract(contractCode);
      if (!result) return;
      if (result.error) {
        setError({
          form: 'compile',
          message: result.error
        });
        return;
      }
      setAbi(result.abi);
      setBytecode(result.bytecode);
      setConstructorInfo(getConstructorInfo(result.abi));
      setIsModalOpen(false);
    } catch (error: any) {
      setError({
        form: 'compile',
        message: error.message
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    compile();
  }, []);

  return (
    <div className="flex flex-col action-node">
      <ErrorModal errors={error} isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen} isLoading={isLoading} />
      {bytecode && (
        <DeployContract
          constructorInfo={constructorInfo}
          abi={abi}
          bytecode={bytecode}
          setContract={setContract}
        />
      )}
      {/* {
        contract && ( */}
          <DeployedContracts contract={contract} />
        {/* )
      } */}
    </div>
  );
}

export default ActionNode;
