import { useState } from "react";
import { Contract } from "ethers";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";


import { useEthersSigner } from "../../../../../utils/useSigner";
import { Deploy } from "../../../../utils/deploy";
import { Button } from "../../../../../components/ui/button";
import ConstructorInputs from "./constructorInputs";
import useToDeployContract from "../../../../hooks/deploy";
import "./index.scss";
import useContract from "../../../../hooks/contract";
import AnsiErrorDisplay from "./ansiErrorDisplay";

function DeployContract(props: any) {
  const { constructorInfo, abi, bytecode, setContract } = props;
  const [contractAddress, setContractAddress] = useState("");
  const signer = useEthersSigner();
  const { saveToLocalStorage } = useToDeployContract();
  const { testContract, testCode } = useContract();
  const [constructorValues, setConstructorValues] = useState(
    Array(constructorInfo.length).fill("")
  );
  const [result, setResult] = useState("");


  const handleInputChange = (index: number, value: string) => {
    const newValues = [...constructorValues];
    newValues[index] = value;
    setConstructorValues(newValues);
  };

  const deploy = async () => {
    try {
      const address = await Deploy(constructorValues, abi, bytecode, signer);
      const contract = new Contract(address, abi, signer);
      saveToLocalStorage({ address, abi, constructorValues });
      setContractAddress(address);
      setContract(contract);
    } catch (error: any) {
      console.log("Deploy Error: ", error.message);
    }
  };

  const runTest = async () => {
    try {

      const _result = await testContract();
      if (_result.success)
        setResult(_result.output);
      setResult(_result.detail);
      console.log("Test Result: ", _result);
    } catch (error: any) {
      console.log("Test Error: ", error.message);
    }
  };


  return (
    <div className="deploy-contract">
      <div className="deploy-panel">
        {constructorInfo.length > 0 ? (
          <ConstructorInputs
            constructorInfo={constructorInfo}
            onInputChange={handleInputChange}
          />
        ) : (
          <p>Constructor</p>
        )}
        <Button
          className="deploy-button"
          onClick={deploy}
          variant="outline"
          color="error"
        >
          Deploy
        </Button>
        <Button onClick={runTest}>Test</Button>

        <div className="test-deploy-info">
          <div className="test-deploy-info-item">
            <SyntaxHighlighter language="javascript" style={vscDarkPlus} className="test-code-editor">
              {testCode}
            </SyntaxHighlighter>
          </div>
          <div className="test-deploy-info-item test-deploy-info-item-result">
            {
              result && (<AnsiErrorDisplay errors={result} />)
            }
          </div>
        </div>
      </div>

    </div>
  );
}

export default DeployContract;
