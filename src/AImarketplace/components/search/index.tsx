import React, { useState } from "react";
import "./index.scss";
import { Input } from "../../../components/ui/input";
import "./index.scss";

const SearchPan = () => {
  const [searchInput, setSearchInput] = useState<string>("");

  return (
    <div className="max-w-[300px]">
      <Input
        type="text"
        placeholder="ETH, Fantom, ..."
        className="rounded-full bg-white px-5 py-5"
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
  );
};

export default SearchPan;
