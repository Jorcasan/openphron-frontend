import React from "react";
import useContract from "../../../../hooks/contract";
import useContracts from "../../../../hooks/contracts";
import './index.scss'

const SideBar = () => {
    const { contractId, contracts, changeContract } = useContracts();
    const { deleteContract } = useContract();

    return (
        <aside className="sidebar">
            {
                contracts.map((contract, index) =>
                    <>
                        <button
                            className="sidebar-btn"
                            data-selected={contractId == index}
                            key={index}
                            onClick={() => changeContract(index)} >
                            {contract.name}
                            <span onClick={() => deleteContract(index)}>🗑</span>
                        </button>
                    </>
                )
            }

        </aside>
    )
}

export default SideBar;