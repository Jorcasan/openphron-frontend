import React, { useMemo } from 'react';
import { getAllFunctionsInfo } from '../../../../../utils/deploy';
import EachFunction from './eachFunction';
import './index.scss';

function ContractFunctions(props) {
    const { abi, contractInStorage } = props;

    const functions = useMemo(() => {
        return getAllFunctionsInfo(abi);
    }, [])

    return (
        <div className='contract-functions' >
            {
                functions.map((functionInfo, index) => (
                    <EachFunction key={index} functionInfo={functionInfo} contractInStorage={contractInStorage} />
                ))
            }
        </div>
    )
}

export default ContractFunctions;