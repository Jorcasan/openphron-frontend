import { useNavigate } from 'react-router-dom';
import { FilePlus } from "lucide-react";

import useContract from "smartcontract-builder/hooks/contract";
import './index.scss';
import useAuth from 'smartcontract-builder/hooks/auth';

const UseButton = () => {
    const { addSharedContract } = useContract();
    const { isAuth, sign } = useAuth();
    const navigate = useNavigate();

    const handleAddSharedContract = async () => {
        if (!isAuth) {
            await sign()
            return;
        }
        await addSharedContract();
        navigate('/agent');
    }

    return (
        <button className="use-button" onClick={handleAddSharedContract}>
            <FilePlus size={20} />
            <span>{
                isAuth ? 'Use' : 'Please, sign to use!'
            } </span>
        </button>
    )
}

export default UseButton;