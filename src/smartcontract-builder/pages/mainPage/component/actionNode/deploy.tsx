import { useEffect, useMemo, useState } from "react";
import { Loader } from "lucide-react";

import useToDeployContract from "smartcontract-builder/hooks/deploy";
import useContracts from "smartcontract-builder/hooks/contracts";
import useContract from "smartcontract-builder/hooks/contract";
import { Deploy } from "smartcontract-builder/utils/deploy";
import ConstructorInputs from "./constructorInputs";
import { useEthersSigner } from "utils/useSigner";
import { Button } from "components/ui/button";
import { Badge } from "components/ui/badge";
import ErrorPanel from "./errorPanel";
import networks from 'smartcontract-builder/utils/networks.json';

function DeployContract(props: any) {
  const { constructorInfo, abi, bytecode, setIsDeployed, latestContract } = props;
  const { signer, chainId } = useEthersSigner();

  const { testContract, addDeployedContract, sendMessage, approve, currentContract, testCode } = useContract();
  const { saveToLocalStorage } = useToDeployContract();
  const { isLoading, setIsLoading } = useContracts();
  const { verifyContract } = useContract();

  const [constructorValues, setConstructorValues] = useState(
    Array(constructorInfo.length).fill("")
  );
  const [result, setResult] = useState<any>({ form: "test", message: "" });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isGenerated, setIsGenerated] = useState(false);
  const [verifyLoading, setVerifyLoading] = useState(false);
  const [url, setUrl] = useState(null);

  const verifyAvailable = useMemo(() => {
    console.log("verifyAvailable: ", latestContract);
    return networks.find((network) => network.id === latestContract?.chainId);
  }, [abi])

  useEffect(() => {
    if (!testCode) setIsGenerated(false);
    else setIsGenerated(true);
  }, [testCode])

  const handleInputChange = (index: number, value: string) => {
    const newValues = [...constructorValues];
    newValues[index] = value;
    setConstructorValues(newValues);
  };

  const deploy = async () => {
    try {
      const address = await Deploy(constructorValues, abi, bytecode, signer);
      const data = {
        address,
        abi,
        chainId,
        constructorInfo,
        constructors: constructorValues
      };
      saveToLocalStorage(data);
      setIsDeployed(true);
      addDeployedContract(data);
    } catch (error: any) {
      console.log("Deploy Error: ", error.message);
      setIsDeployed(false);
    }
  };

  const runTest = async () => {
    console.log("Running Tests...");
    try {
      setResult({ form: "test", message: "Running tests..." });
      setIsLoading(true);
      setIsModalOpen(true);
      const _result = await testContract();
      if (!_result) throw new Error("Server Error!");
      setResult({
        form: "test",
        message: _result.success ? _result.output : _result.error,
      });
    } catch (error: any) {
      console.log("Test Error: ", error.message);
    } finally {
      setIsLoading(false);
      setIsGenerated(false);
    }
  };

  const generateTestScript = async (message: string, stepId?: number) => {
    console.log("Generating TestScript...");
    try {
      setIsModalOpen(true);
      const reply = await sendMessage(currentContract._id, message, stepId);
      if (!reply) return false;
      await approve(true);

      setIsGenerated(true);
      setIsModalOpen(false);
      console.log("TestScript is generated!")
      return true;
    } catch (error: any) {
      console.log("Test Error: ", error.message);
      return false;
    }
  };
  const verify = async () => {
    if (url) {
      window.open(url, '_blank');
      return;
    }
    if (!verifyAvailable) return;
    setVerifyLoading(true);
    const _url = await verifyContract(latestContract?.address, latestContract?.constructors, latestContract?.chainId);
    setUrl(_url);
    setVerifyLoading(false);
  }

  return (
    <div className="deploy-contract py-[20px] md:p-[20px] text-black">
      <div className="deploy-panel max-w-[325px] md:max-w-[500px]">
        <h2 className="deploy-title text-lg md:text-[24px]">
          Contract Ready to Deploy
        </h2>
        <div className="deploy-content">
          <ConstructorInputs
            constructorInfo={constructorInfo}
            onInputChange={handleInputChange}
          />
          <div className="button-group flex-col md:flex-row md:mt-[40px]">
            <Button className="h-10" onClick={deploy}>
              <span className="button-icon">🚀</span>
              Deploy Contract
            </Button>
            {isLoading ? (
              <Button className="testing-button w-full" disabled>
                <Loader className="button-icon animate-spin" size={18} />
              </Button>
            ) : (
              <div className="flex flex-col items-end gap-1">
                <Button
                  onClick={() => !isGenerated ? generateTestScript("test") : runTest()}
                  variant="outline"
                  className="h-10 w-full"
                  disabled
                >
                  <span className="button-icon">🧪</span>
                  {isGenerated ? "Run Tests" : "Generate TestScript"}
                </Button>
                <Badge
                  variant="yellow"
                  className="-mt-3 -mr-3 z-10 select-none"
                >
                  Coming Soon
                </Badge>
              </div>
            )}
          </div>
          {
            verifyAvailable &&
            <Button onClick={verify} className="px-5 ml-[40%]" variant="outline" size={"sm"} >
              {
                url ? "View on Etherscan" :
                  (verifyLoading ? <Loader className="w-4 h-4 animate-spin" /> : "Verify")
              }
            </Button>
          }
        </div>
        <ErrorPanel
          errors={result}
          isModalOpen={isModalOpen}
          generateTestScript={generateTestScript}
          setIsModalOpen={setIsModalOpen}
        />
      </div>
    </div>
  );
}

export default DeployContract;