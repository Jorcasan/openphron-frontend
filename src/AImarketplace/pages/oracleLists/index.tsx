import useOracles from "../../hooks/useOracles";
import Oracle from "./components/oracle";
import OracleHeader from "../../../AImarketplace/components/header";
import "./index.scss";

const OracleList = () => {
  const { oracles }: { oracles: Oracle[] } = useOracles();

  return (
    <div className="w-full">
      <main className="max-w-[1390px] mx-auto px-4 xl:px-0 pt-6">
        <OracleHeader />
        <div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 mt-6 gap-4"
        >
          {oracles.map((oracle: Oracle, index: number) => (
            <Oracle oracle={oracle} key={index} />
          ))}
        </div>
      </main>
    </div>
  );
};

export default OracleList;