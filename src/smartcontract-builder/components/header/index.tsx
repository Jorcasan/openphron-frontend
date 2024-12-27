import React, { useEffect, useState } from "react";
import './index.scss';
import { Link } from 'react-router-dom';
import { ConnectWallet, useAddress } from "@thirdweb-dev/react";
import useWorkflow from "../../hooks/workflow";
import useContracts from "../../hooks/contracts";
import useOracles from "../../../AImarketplace/hooks/useOracles";
import useQuestions from "../../../AImarketplace/hooks/useQuestions";
import useTimer from "../../../utils/useTimer";

const Header: React.FC = () => {
    const address = useAddress();
    const { updateContracts } = useContracts();
    const { updateOracle, updateSomeOracle } = useOracles();
    const { updateQuestions } = useQuestions();
    const { updateWorkflow } = useWorkflow();

    const {timer} = useTimer(10);

    useEffect(() => {
        if (address) {
            updateContracts(address);
        }
    }, [address]);

    useEffect(()=>{
        updateOracle();
        updateQuestions();
        updateWorkflow();
        updateSomeOracle();
        if (address) {
            updateContracts(address);
        }
    },[timer])

    return (
        <header className="header">
            <Link to="/" className="logo">
                <img className="logo-img" src="/images/logo.svg" alt="OpenPhron Logo" />
                <span className="logo-text">OpenPhron</span>
            </Link>
            <div className="header-nav">
                <nav>
                    {address ?
                        <>
                            <Link to="/oracle">AI Library</Link>
                            <Link to="/create-oracle">Contribute</Link>
                            <Link to="/agent">My Contracts</Link>
                            <Link to="/subscriptions">My Subscriptions</Link>
                        </>
                        : (<>
                            <Link to="">AI Library</Link>
                            <Link to="">My Contract</Link>
                        </>)}

                </nav>
                <ConnectWallet switchToActiveChain={true} />
            </div>
        </header>
    );
};

export default Header;
