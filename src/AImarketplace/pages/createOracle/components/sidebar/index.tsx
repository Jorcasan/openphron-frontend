import React, { useEffect, useState } from "react";
import { styledString } from "../../../../utils";
import useOracles from "../../../../hooks/useOracles";

import "./index.scss";
import { useAddress } from "@thirdweb-dev/react";


const Sidebar = ({ setOracleId }) => {
    const address = useAddress();
    const { oracles } = useOracles();
    let userOracles = oracles.filter((item) => (item.owner == address))

    useEffect(() => {
        if (userOracles.length > 0) setOracleId(userOracles[0].id);
    }, [])

    return (
        <div className="oracle-sidebar">
            <div className="color-button" onClick={() => setOracleId(null)}>
                {"+Add New Oracle"}
            </div>
            <div className="sidebar-list">
                {
                    userOracles.map((oracle, index) => (
                        <div key={index} className="item" onClick={() => setOracleId(oracle.id)}>
                            {styledString(oracle.name)}
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default Sidebar