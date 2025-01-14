// import React from "react";
// import { useNavigate } from "react-router-dom";
// import "./index.scss";
// import image from "../../../../assets/oracleImage.webp";
// import { styledString } from "../../../../utils";

// const Oracle = ({ oracle }: { oracle: Oracle }) => {
//   const { id } = oracle;
//   const navigate = useNavigate();

//   const onDetail = () => {
//     navigate(`/oracle/detail/${id}`);
//   };

//   return (
//     <div className="card" onClick={onDetail}>
//       <img src={image} alt="Sports Information" />

//       <div className="card-content">
//         <h2>{oracle.name}</h2>
//         <p>{oracle.description}</p>
//         <p>Owner: {styledString(oracle.owner, 10)}</p>
//       </div>
//       <div className="card-footer">
//         <span>{oracle.subscriptionPrice} ETH</span>
//       </div>
//     </div>
//   );
// };

// export default Oracle;

import { useNavigate } from "react-router-dom";
import "./index.scss";
import image from "../../../../assets/oracleImage.webp";
import { styledString } from "../../../../utils";
import { Button } from "../../../../../components/ui/button";

interface OracleProps {
  oracle: {
    id: string;
    name: string;
    description: string;
    owner: string;
    subscriptionPrice: number;
  };
}

const Oracle: React.FC<OracleProps> = ({ oracle }) => {
  const navigate = useNavigate();

  const onDetail = () => {
    navigate(`/oracle/detail/${oracle.id}`);
  };

  return (
    <div
      className="bg-white max-w-[500px] rounded-lg shadow-md overflow-hidden transition-transform duration-300 ease-in-out transform hover:scale-105 cursor-pointer"
      onClick={onDetail}
    >
      <div className="relative max-h-[200px] overflow-hidden">
        <img src={image} alt="Sports Information" className="object-cover" />
      </div>
      <div className="p-6">
        <h2 className="text-2xl font-semibold text-gray-800 mb-2">
          {oracle.name}
        </h2>
        <p className="text-gray-600 mb-4">{oracle.description}</p>
        <p className="text-sm text-gray-500 mb-4">
          Owner:{" "}
          <span className="font-medium">{styledString(oracle.owner, 10)}</span>
        </p>
        <div className="flex justify-between items-center">
          <span className="text-lg font-bold text-indigo-600">
            {oracle.subscriptionPrice} ETH
          </span>
          <Button
            onClick={(e) => {
              e.stopPropagation();
              onDetail();
            }}
          >
            View Details
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Oracle;
