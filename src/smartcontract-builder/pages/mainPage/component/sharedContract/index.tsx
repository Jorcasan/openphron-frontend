import { useEffect } from 'react';
import { useParams } from "react-router-dom";

import useContract from '../../../../hooks/contract';
import './index.scss';
import Steps from '../steps';
import ResultPage from '../result'
import SharedHistory from './component/sharedContractHistory'

const ShareContract = () => {
    const { accessToken } = useParams();
    const { isFinalStep, results, getSharedContract } = useContract();

    const fetchContract = async () => {
        await getSharedContract(accessToken as string);
    }

    useEffect(() => {
        fetchContract();
    }, []);

    return (
        <div className="shared-container">
            <Steps />
            {isFinalStep ? <ResultPage results={results} /> : <SharedHistory />}
        </div>
    );
};

export default ShareContract;