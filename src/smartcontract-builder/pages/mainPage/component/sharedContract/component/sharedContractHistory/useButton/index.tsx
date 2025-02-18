import { useNavigate } from 'react-router-dom';
import { Plus } from "lucide-react";

import useContract from "smartcontract-builder/hooks/contract";
import './index.scss';

const UseButton = () => {
    const { addSharedContract } = useContract();
    const navigate = useNavigate();

    const handleAddSharedContract = async () => {
        await addSharedContract();
        navigate('/agent');
    }

    return (
        <button className="use-button" onClick={handleAddSharedContract}>
            <Plus />
            <span>Use Contract</span>
        </button>
    )
}

export default UseButton;