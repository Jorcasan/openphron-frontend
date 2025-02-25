import { useNavigate } from 'react-router-dom';
import { FilePlus } from "lucide-react";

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
            <FilePlus size={20} />
            <span>Use</span>
        </button>
    )
}

export default UseButton;