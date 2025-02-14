import { Plus } from "lucide-react";
import { useNavigate } from 'react-router-dom';

import './index.scss';
import useContract from "../../../../../../../hooks/contract";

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