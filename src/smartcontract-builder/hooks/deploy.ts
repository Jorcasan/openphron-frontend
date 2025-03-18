import { useAccount } from "wagmi";
import { Contract } from "ethers";

import serverProvider from "smartcontract-builder/service/server";
import { useEthersSigner } from 'utils/useSigner';
import useContract from "./contract";
import { checkError } from "utils";

const useToDeployContract = () => {
  const { signer } = useEthersSigner();
  const account = useAccount();

  const { currentContract } = useContract();

  const saveToLocalStorage = ({ address, abi, chainId }: any) => {
    try {
      console.log("saveToLocalStorage", address, abi, chainId);
      if (!address || !abi || !chainId) throw new Error("Invalid Parameters");
      const contractToDeploy = {
        userAddress: account.address,
        address,
        abi,
        chainId,
        timestamp: new Date().toISOString(),
      };
      const _deployedContracts: any = localStorage.getItem(currentContract.id);
      let deployedContracts: any = JSON.parse(_deployedContracts);

      if (!deployedContracts) {
        localStorage.setItem(
          currentContract.id,
          JSON.stringify([contractToDeploy])
        );
      } else {
        deployedContracts.push(contractToDeploy);
        localStorage.setItem(
          currentContract.id,
          JSON.stringify(deployedContracts)
        );
      }
      return contractToDeploy;
    } catch (error: any) {
      console.log("saveToLocalStorage Error!", error.message);
    }
  };

  const deleteContract = (id: any) => {
    try {
      if (!window.confirm("Do you want delete this contract?")) return;
      const _deployedContracts: any = localStorage.getItem(currentContract.id);
      const deployedContracts = JSON.parse(_deployedContracts);
      deployedContracts.splice(id, 1);
      localStorage.setItem(currentContract.id, JSON.stringify(deployedContracts));
      return deployedContracts;
    } catch (error: any) {
      console.log("deleteContract Error!", error.message);
    }
  };

  const getDeployedContracts = async (): Promise<any> => {
    try {
      const _deployedContracts: any = localStorage.getItem(currentContract.id);
      let deployedContracts = JSON.parse(_deployedContracts);
      if (!deployedContracts) {
        deployedContracts = await serverProvider.getDeployedContract(currentContract.id);
        if (!deployedContracts) return [];
      }

      return deployedContracts.reverse().map((item: any) => ({
        ...item, contract: new Contract(item.address, item.abi, signer),
      }));
    } catch (error: any) {
      console.log("getDeployedContracts Error!", error.message);
      return [];
    }
  };

  const getLatestDeployedContract = (contractId: string) => {
    try {
      const _deployedContracts: any = localStorage.getItem(contractId);
      const deployedContracts = JSON.parse(_deployedContracts);
      if (!deployedContracts?.length) return null;
      return deployedContracts.reverse()[0];
    } catch (error: any) {
      console.log("getLatestDeployedContract Error!", error.message);
      return null;
    }
  };

  return {
    saveToLocalStorage,
    getDeployedContracts,
    deleteContract,
    getLatestDeployedContract
  };
};

export default useToDeployContract;