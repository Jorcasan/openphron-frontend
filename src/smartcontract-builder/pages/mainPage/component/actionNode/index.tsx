import React, { useEffect, useState } from "react";
import useContract from "../../../../hooks/contract";
import { getConstructorInfo } from "../../../../utils/deploy";
import DeployedContracts from "./contractFunctions";
import './index.scss'
    ;
import DeployContract from "./deploy";
function ActionNode() {
    const [abi, setAbi] = useState(null);
    const [bytecode, setBytecode] = useState("");
    const { contractCode, compileContract } = useContract();
    const [constructorInfo, setConstructorInfo] = useState([]);
    const [contract, setContract] = useState(null);

    const compile = async () => {
        const result: any = await compileContract(contractCode);
        if (result == null) return;
        setAbi(result.abi);
        setBytecode(result.bytecode);
        const _constructorInfo = getConstructorInfo(result.abi);
        console.log({ _constructorInfo })
        setConstructorInfo(_constructorInfo)
    }

    useEffect(() => {
        compile();
    }, [])

    return (
        <div className="action-node" >
            {
                bytecode && <DeployContract constructorInfo={constructorInfo} abi={abi} bytecode={bytecode} setContract={setContract} />
            }
            <DeployedContracts contract={contract} />
        </div>
    )
}


export default ActionNode;