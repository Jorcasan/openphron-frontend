import { Contract } from "ethers";
import useContract from "./contract";
import { useEthersSigner } from '../../utils/useSigner'

const useToDeployContract = () => {
    const { currentContract } = useContract();
    const signer = useEthersSigner();

    const saveToLocalStorage = ({ address, abi, constructorValues }: any) => {
        const contractToDeploy = {
            address: address,
            abi: abi,
            constructorValues: constructorValues,
            timestamp: new Date().toISOString()
        }
        const _deployedContracts: any = localStorage.getItem(currentContract.id);
        let deployedContracts: any = JSON.parse(_deployedContracts);

        if (!deployedContracts) {
            localStorage.setItem(currentContract.id, JSON.stringify([contractToDeploy]))
        } else {
            deployedContracts.push(contractToDeploy)
            localStorage.setItem(currentContract.id, JSON.stringify(deployedContracts))
        }

        return contractToDeploy;
    }

    const deleteContract = (id) => {
        if(!window.confirm("Do you want delete this contract?")) return;
        const _deployedContracts: any = localStorage.getItem(currentContract.id);
        const deployedContracts = JSON.parse(_deployedContracts);
        deployedContracts.splice(id, 1);
        localStorage.setItem(currentContract.id, JSON.stringify(deployedContracts));
        return deployedContracts;
    }

    const getDeployedContracts = (): any => {
        const _deployedContracts: any = localStorage.getItem(currentContract.id);
        const deployedContracts = JSON.parse(_deployedContracts);
        if (!deployedContracts) return [];
        return deployedContracts.map((item, index) => ({
            ...item,
            contract: new Contract(item.address, item.abi, signer)
        }))
    }


    return {
        saveToLocalStorage,
        getDeployedContracts,
        deleteContract
    }
}

export default useToDeployContract;