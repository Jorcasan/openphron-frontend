import React, { useState } from "react";
import './index.scss';

const SearchPan = () => {
    const [searchInput, setSearchInput] = useState<string>("");

    return (
        <div className="search-panel">
            <div className="search-container">
                <div className="search-input-container">
                    <label className="search-label">
                        <input
                            type="text"
                            placeholder="ETH, Fantom, ..."
                            className="search-input"
                            value={searchInput}
                            onChange={(e) => setSearchInput(e.target.value)}
                            aria-label="Search cryptocurrencies"
                        />
                    </label>
                </div>
            </div>
        </div>
    );
}

export default SearchPan;
