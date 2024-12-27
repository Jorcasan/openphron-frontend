import React from "react";
import useOracles from "../../hooks/useOracles";
import OracleHeader from "../../components/header";
import "./index.scss";
import Oracle from "./components/oracle";

// Define the type for an Oracle


const styles: React.CSSProperties = {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "start",
};

const OracleList: React.FC = () => {
    const { oracles }: { oracles: Oracle[] } = useOracles();

    return (
        <main className="main">
            <OracleHeader />
            <div className="item-list" style={styles}>
                {oracles.map((oracle: Oracle, index: number) => (
                    <Oracle oracle={oracle} key={index} />
                ))}
            </div>
        </main>
    );
};

export default OracleList;
