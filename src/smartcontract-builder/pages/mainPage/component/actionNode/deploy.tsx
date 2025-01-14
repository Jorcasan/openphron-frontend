import React, { useState } from "react";
import { Button, Input } from "@mui/material";
import { useEthersSigner } from "../../../../../utils/useSigner";
import { Deploy } from "../../../../utils/deploy";
import './index.scss';
import ConstructorInputs from "./constructorInputs";
import useToDeployContract from "../../../../hooks/deploy";
import { Contract } from "ethers";

function DeployContract(props) {
    const signer = useEthersSigner();
    const { constructorInfo, abi, bytecode, setContract } = props;
    const [contractAddress, setContractAddress] = useState("");
    const [constructorValues, setConstructorValues] = useState(
        Array(constructorInfo.length).fill("")
    );
    const { saveToLocalStorage } = useToDeployContract();


    const handleInputChange = (index, value) => {
        const newValues = [...constructorValues];
        newValues[index] = value;
        setConstructorValues(newValues);
    };

    const deploy = async () => {
        try {
            const address = await Deploy(constructorValues, abi, bytecode, signer)
            const contract = new Contract(address, abi, signer);
            saveToLocalStorage({ address, abi, constructorValues })
            setContractAddress(address);
            setContract(contract);
        } catch (error: any) {
            console.log("Deploy Error: ", error.message);
        }
    }



    return (

        <div className="deploy-contract" >
            <div className="deploy-panel">
                {
                    constructorInfo.length > 0
                        ? <ConstructorInputs constructorInfo={constructorInfo} onInputChange={handleInputChange} />
                        : <p>Constructor</p>
                }
                <Button
                    className="deploy-button"
                    onClick={deploy}
                    variant="outlined"
                    color="error"
                >Deploy</Button>
            </div>
        </div>
    );
}

export default DeployContract;
