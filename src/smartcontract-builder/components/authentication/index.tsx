import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import useAuth from "smartcontract-builder/hooks/auth";
import { useEthersSigner } from "utils/useSigner";
import { Button } from "../../../components/ui/button";
import "./index.scss";


const Signature: React.FC = () => {
  const navigate = useNavigate();
  const { isAuth, sign } = useAuth();
  const { signer } = useEthersSigner();

  useEffect(() => {
    if (!isAuth) return;
    navigate("/dashboard");
  }, [isAuth]);

  const signAndMove = async () => {
    await sign();
    navigate("/dashboard");
  };

  return (
    <div className="dashboard-container">
      <h2>
        Welcome to <span className="text-primary">OpenPhron</span>
      </h2>
      {!isAuth && signer ? (
        <>
          <Button size="lg" className="p-7 text-xl" onClick={signAndMove}>
            Sign Message
          </Button>
        </>
      ) : (
        // <p className="wallet_connect_message">Please connect to MetaMask!</p>
        <ConnectButton />
      )}
    </div>
  );
};

export default Signature;
