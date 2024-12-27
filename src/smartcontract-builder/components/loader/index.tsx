import React, { useContext } from "react";
import "./index.scss";

const Loader = ({ type, value }: any) => {
    return (
        <>
            <div className={`loading-${type}`} >
                <div className={`loader ${type}`} ></div>
            </div>
            <div className="loadingNumber">{value && <h4>{value}</h4>}</div>
        </>
    );
};

export default Loader;
