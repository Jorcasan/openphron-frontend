import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./index.scss";
import useAuth from "smartcontract-builder/hooks/auth";
import { useEthersSigner } from "utils/useSigner";
import { Button } from "../../../components/ui/button";

const Signature: React.FC = () => {
  const navigate = useNavigate();
  const { isAuth, sign } = useAuth();
  const { signer } = useEthersSigner();

  useEffect(() => {
    if (isAuth) navigate("/dashboard");
  }, [isAuth]);

  const signAndMove = async () => {
    await sign();
    navigate("/dashboard");
  };

  return (
    <div className="dashboard-container">
      <h2>Welcome to OpenPhron</h2>
      {!isAuth && signer ? (
        <>
          <Button size="lg" className="p-7 text-xl" onClick={signAndMove}>
            Sign Message
          </Button>
        </>
      ) : (
        <p className="wallet_connect_message">Please connect to MetaMask!</p>
      )}
    </div>
  );
};

export default Signature;
