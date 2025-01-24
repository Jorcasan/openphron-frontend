import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAccount } from 'wagmi';
import { Input } from '@mui/material';
import { useEthersSigner } from '../../../utils/useSigner';
import './index.scss';

const Signature: React.FC = () => {
    const navigate = useNavigate();
    const signer: any = useEthersSigner();
    const { address } = useAccount();
    const [message, setMessage] = useState("");

    const signature = async () => {
        try {
            if (!signer || !address) throw new Error("No signer found. Please connect to MetaMask.");
            if (!message) throw new Error("Try to input your message for signature!");
            const signature = await signer.signMessage(message);
            console.log("signature: ", signature);
            localStorage.setItem(address, JSON.stringify({
                signature, message
            }));
            navigate("/dashboard")
        } catch (error: any) {
            console.error("Error signing message:", error.message);
            alert(error.message);
        }
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement | HTMLInputElement>) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault(); // Prevents a new line from being added
            console.log("Enter key pressed");
            signature();
        }
    };

    return (
        <div className="dashboard-container">
            <h2>Welcome to the OpenPhron</h2>
            <Input className='input-message' onChange={(e) => setMessage(e.target.value)} onKeyDown={handleKeyDown} />
            <button className='signButton' onClick={signature} >Sign</button>
            <div className='buttons' >
                <button onClick={() => navigate("/dashboard")} >GetStarted</button>
            </div>
        </div>
    );
};

export default Signature;
