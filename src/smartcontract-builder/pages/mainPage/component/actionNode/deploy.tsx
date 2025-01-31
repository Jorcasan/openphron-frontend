import { useState } from "react";
import { Contract } from "ethers";
import { useEthersSigner } from "../../../../../utils/useSigner";
import { Deploy } from "../../../../utils/deploy";
import { Button } from "../../../../../components/ui/button";
import ConstructorInputs from "./constructorInputs";
import useToDeployContract from "../../../../hooks/deploy";
import useContract from "../../../../hooks/contract";
import ErrorPanel from "./errors";

function DeployContract(props: any) {
  const { constructorInfo, abi, bytecode, setContract } = props;
  const { testContract } = useContract();

  const [isLoading, setIsLoading] = useState(false);
  const [contractAddress, setContractAddress] = useState("");
  const { signer, chainId } = useEthersSigner();

  const { saveToLocalStorage } = useToDeployContract();
  const [constructorValues, setConstructorValues] = useState(
    Array(constructorInfo.length).fill("")
  );
  const [result, setResult] = useState<any>({ form: 'test', message: '' });
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleInputChange = (index: number, value: string) => {
    const newValues = [...constructorValues];
    newValues[index] = value;
    setConstructorValues(newValues);
  };

  const deploy = async () => {
    try {
      console.log({ chainId });
      const address = await Deploy(constructorValues, abi, bytecode, signer);
      const contract = new Contract(address, abi, signer);

      saveToLocalStorage({ address, abi, chainId });
      setContractAddress(address);
      setContract(contract);
    } catch (error: any) {
      console.log("Deploy Error: ", error.message);
    }
  };

  const runTest = async () => {
    try {
      setIsLoading(true);
      setIsModalOpen(true);
      console.log("test1")
      const _result = await testContract();
      console.log("test2")
      if (!_result) return;
      console.log("result", _result);
      console.log("test3")
      setResult({
        form: 'test',
        message: _result.success ? _result.output : _result.error
      });
    } catch (error: any) {
      console.log("Test Error: ", error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="deploy-contract">
      <div className="deploy-panel" >
        {constructorInfo.length > 0 ? (
          <ConstructorInputs
            constructorInfo={constructorInfo}
            onInputChange={handleInputChange}
          />
        ) : (
          <p>Constructor</p>
        )}
        <div className="button-group">
          <Button
            className="deploy-button"
            onClick={deploy}
            variant="outline"
            color="error"
          >
            Deploy
          </Button>
          <Button onClick={runTest}>Test</Button>
        </div>
        <ErrorPanel
          errors={result}
          isModalOpen={isModalOpen}
          setIsModalOpen={setIsModalOpen}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
}

export default DeployContract;
