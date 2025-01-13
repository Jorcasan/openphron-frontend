import { useState } from 'react';
import useOracles from '../../hooks/useOracles';
import './index.scss';
import Sidebar from './components/sidebar';
import MainPanel from './components/mainPan';
import CreatePanel from './components/createPanel';

const CreateOracle = () => {
    const { oracles } = useOracles();

    const [oracleId, setOracleId] = useState<string | null>(null);
    const oracle = oracles.find(oracle => oracle.id == oracleId);

    return (
        <div className="create-oracle-page">
            <Sidebar setOracleId={setOracleId} oracleId={oracleId} />
            <div className='content'>
                {
                    oracleId === null ? <CreatePanel /> : <MainPanel oracle={oracle} />
                }
            </div>

        </div>
    );
};

export default CreateOracle;
