import React, { useState } from "react";
import "./index.scss";
import { Input } from "../../../components/ui/input";

const SearchPan = () => {
  const [searchInput, setSearchInput] = useState<string>("");

  return (
    <div className="max-w-[300px]">
      <div className="search-container">
        <div className="search-input-container bg-white rounded-lg">
          <Input
            type="text"
            placeholder="ETH, Fantom, ..."
            className="rounded-lg"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            aria-label="Search cryptocurrencies"
          />
          {/* <label className="search-label"> */}
          {/* <input
              type="text"
              placeholder="ETH, Fantom, ..."
              className="search-input"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              aria-label="Search cryptocurrencies"
            /> */}
          {/* </label> */}
        </div>
      </div>
    </div>
  );
};

export default SearchPan;
