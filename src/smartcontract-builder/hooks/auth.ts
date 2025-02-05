import { useContext, useState } from "react";
import { ContractContext } from "../context";
import { useEthersSigner } from "utils/useSigner";
import { useAccount } from "wagmi";
import { createNotification, showNotification } from "./../../utils";

const useAuth = () => {
  const { state, update } = useContext(ContractContext) as ContractContextValue;
  const { signer } = useEthersSigner();
  const { address } = useAccount();

  const getSignature = () => {
    if (!address) {
      // createNotification("warning", "Please connect your wallet!");
      update({ isAuth: false });
      return;
    }
    const _signature = localStorage.getItem(address);
    if (!_signature) {
      // createNotification("error", "Please sign in!");
      update({ isAuth: false });
      return;
    }
    update({ isAuth: true });
  };

  const sign = async () => {
    try {
      const message = "welcome to openPhron";
      if (!signer || !address)
        throw new Error("No signer found. Please connect to MetaMask.");
      const signature = await signer.signMessage(message);
      console.log("signature: ", signature);
      localStorage.setItem(
        address,
        JSON.stringify({
          signature,
          message,
        })
      );
      createNotification("success", "Signed in successfully!");
      update({ isAuth: true });
    } catch (error: any) {
      console.error("Error signing message:", error.message);
      showNotification("signature",error.message);
    }
  };

  return {
    isAuth: state.isAuth,
    getSignature,
    sign,
  };
};

export default useAuth;
