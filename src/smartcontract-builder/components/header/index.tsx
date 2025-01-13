import React, { useEffect } from "react";
import './index.scss';
import { Link, useLocation } from 'react-router-dom';
import { ConnectButton } from '@rainbow-me/rainbowkit'
import useWorkflow from "../../hooks/workflow";
import useContracts from "../../hooks/contracts";
import useOracles from "../../../AImarketplace/hooks/useOracles";
import useQuestions from "../../../AImarketplace/hooks/useQuestions";
import useTimer from "../../../utils/useTimer";
import { useAccount } from "wagmi";

const Header: React.FC = () => {
    const { address } = useAccount();
    const { updateContracts } = useContracts();
    const { updateOracles, updateSomeOracle } = useOracles();
    const { updateQuestions } = useQuestions();
    const { updateWorkflow } = useWorkflow();
    const location = useLocation();
    const { timer } = useTimer(10);

    useEffect(() => {
        if (address) {
            updateContracts(address);
        }
    }, [address]);

    useEffect(() => {
        updateOracles();
        updateQuestions();
        updateWorkflow();
        updateSomeOracle();
        if (address) {
            updateContracts(address);
        }
    }, [timer])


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
                            <Link to="/oracle" title="AILibrary"
                                className={location.pathname === "/oracle" ? 'active-link' : "link"}>
                                AI Library
                            </Link>
                            <Link to="/create-oracle" title="Contribute"
                                className={location.pathname === "/create-oracle" ? 'active-link' : "link"}>
                                Contribute
                            </Link>
                            <Link to="/agent" title="MyContracts"
                                className={location.pathname === "/agent" ? 'active-link' : "link"}>
                                My Contracts
                            </Link>
                            <Link to="/subscriptions" title="MySubscription"
                                className={location.pathname === "/subscriptions" ? 'active-link' : "link"}>
                                My Subscriptions
                            </Link>
                        </>
                        : (<>
                            <Link to="">AI Library</Link>
                            <Link to="">My Contract</Link>
                        </>)}

                </nav>
                <ConnectButton />
                {/* <ConnectWallet /> */}
            </div>
        </header>
    );
};

export default Header;
