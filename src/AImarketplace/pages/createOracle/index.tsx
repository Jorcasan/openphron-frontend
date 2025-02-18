import MainPanel from "./components/mainPan";
import CreatePanel from "./components/createPanel";
import useOracle from "AImarketplace/hooks/useOracle";
import "./index.scss";

const CreateOracle = () => {
  const { oracle, oracleId } = useOracle();
  return (
    <div className="w-full">
      <div className="px-4 xl:px-0 flex gap-12 justify-center mx-auto pt-4">
        {oracleId === null ? <CreatePanel /> : <MainPanel oracle={oracle} />}
      </div>
    </div>
  );
};

export default CreateOracle;