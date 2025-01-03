import React from "react";
import "./header.scss";
import SearchPan from "../search";

const OracleHeader = () => {
  return (
    <header>
      <nav>
        <SearchPan />
      </nav>
    </header>
  );
};

export default OracleHeader;
