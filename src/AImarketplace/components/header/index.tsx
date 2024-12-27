import React from "react";
import './header.scss';
import SearchPan from "../search";

const OracleHeader = () => {

    return (
        <header className="oracle-header">
            <nav className="header-nav">
                <SearchPan />
            </nav>
        </header>
    )
}

export default OracleHeader;