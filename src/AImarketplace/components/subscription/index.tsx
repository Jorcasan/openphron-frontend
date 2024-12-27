import React from "react";
import { useNavigate } from "react-router-dom";
import useOracle from "../../hooks/useOracle";
import { styledString } from "../../utils";
import './index.scss';

const Subscription = ({ sub, key, index }) => {
    const { oracleId } = sub;
    let num = Number(index) + 1;
    console.log("sub")
    const { oracle }: any = useOracle({ id: oracleId });
    const navigate = useNavigate();

    const goToOracle = () => {
        navigate(`/oracle/detail/${oracleId}`)
    }

    return (
        <tr className="sub-tr" onClick={goToOracle} >
            <td>{num}</td>
            <td>{styledString(sub.oracleId)}</td>
            <td>{oracle.name}</td>
            <td>{styledString(sub.user)}</td>
            <td>{styledString(sub.userContract)}</td>
            <td>{sub.expire}</td>
        </tr>
    )
}

export default Subscription