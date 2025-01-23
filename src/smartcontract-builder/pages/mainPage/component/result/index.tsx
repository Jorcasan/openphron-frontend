import { useMemo, useState } from "react";

import { ScrollArea } from "../../../../../components/ui/scroll-area";
import ContentViewer from "../../../../components/contentViewer";
import useContract from "../../../../hooks/contract";
import useWorkflow from "../../../../hooks/workflow";
import Modal from "../../../../components/modal";
import "./index.scss";

const ResultPage = ({ results }) => {
  const [showModal, setShowModal] = useState(-1);
  const { workflow } = useWorkflow();

  const handleCardClick = (index: number) => {
    setShowModal(index);
  };

  const closeModal = () => {
    setShowModal(-1);
  };

  return (
    <ScrollArea className="h-[calc(100vh-190px)] overflow-auto">
      <div className="w-full grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {results.map((result, index) => (
          <ResultCard
            result={result}
            key={index}
            onClick={() => handleCardClick(index)}
          />
        ))}
        {showModal != -1 && (
          <Modal onClose={closeModal}>
            <h2 className="card-name">{results[showModal].name}</h2>
            <ContentViewer content={results[showModal].content} />
          </Modal>
        )}
      </div>
    </ScrollArea>
  );
};

const ResultCard = ({ result, onClick }) => {
  return (
    <>
      {
        result.content &&
        < div
          className="w-full overflow-hidden cursor-pointer bg-white px-4 py-4 rounded-[8px]"
          onClick={onClick}
        >
          <div className="w-full">
            <h2 className="text-base font-bold uppercase border-b pb-1 mb-2">
              {result.name}
            </h2>

            <ContentViewer content={result.content} />
          </div>
        </div >
      }
    </>
  );
};

export default ResultPage;
