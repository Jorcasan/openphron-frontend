import { useEffect, useState } from "react";
import { styledString } from "../../../../utils";
import useOracles from "../../../../hooks/useOracles";

import "./index.scss";
import { useAccount } from "wagmi";


const Sidebar = ({ setOracleId, oracleId }) => {
    const { address } = useAccount();
    const { oracles } = useOracles();
    const [flag, setFlag] = useState(0);
    let userOracles = oracles.filter((item) => (item.owner == address))

    useEffect(() => {
        if (userOracles.length > 0 && flag == 0) {
            setOracleId(userOracles[0].id);
            setFlag(1);
        }
    }, [userOracles])

    return (
        <div className="oracle-sidebar">
            <div className="color-button" onClick={() => setOracleId(null)}>
                {"+Add New Oracle"}
            </div>
            <div className="sidebar-list">
                {
                    userOracles.map((oracle, index) => (
                        <div key={index} className="item"
                            data-selected={oracleId == oracle.id}
                            onClick={() => setOracleId(oracle.id)}>
                            {styledString(oracle.name)}
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default Sidebar