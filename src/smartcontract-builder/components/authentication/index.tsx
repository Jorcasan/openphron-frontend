import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './index.scss';
import useAuth from 'smartcontract-builder/hooks/auth';

const Signature: React.FC = () => {
    const navigate = useNavigate();
    const { isAuth, sign } = useAuth()

    useEffect(() => {
        if (isAuth)
            navigate("/dashboard")
    }, [isAuth])

    const signAndMove = async () => {
        await sign();
        navigate("/dashboard")
    }

    return (
        <div className="dashboard-container">
            <h2>Welcome to OpenPhron</h2>
            {!isAuth && (
                <>
                    <button className='signButton' onClick={signAndMove}>
                        Sign Message
                    </button>
                </>
            )}
        </div>
    );
};

export default Signature;
