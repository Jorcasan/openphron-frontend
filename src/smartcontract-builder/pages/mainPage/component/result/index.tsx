import React, { useMemo, useState } from "react";
import ContentViewer from "../../../../components/contentViewer";
import useContract from "../../../../hooks/contract";
import useWorkflow from "../../../../hooks/workflow";
import Modal from "../../../../components/modal";
import './index.scss'

const ResultPage = () => {
    const { currentContract } = useContract();
    const { workflow } = useWorkflow();
    const [showModal, setShowModal] = useState(-1);

    const handleCardClick = (index: number) => {
        setShowModal(index);
    };

    const closeModal = () => {
        setShowModal(-1);
    };

    const results: any[] = useMemo(() => {
        if (!currentContract) return [];
        if (!workflow) return [];
        return currentContract.steps.map((step: Step, index: number) => ({
            name: workflow.assistors[index].name,
            content: step.result
        }));
    }, [currentContract, workflow]);

    return (
        <div className="cards-container">
            {
                results.map((result, index) => <ResultCard result={result} key={index} onClick={() => handleCardClick(index)} />)
            }
            {showModal != -1 && <Modal onClose={closeModal}>
                <h2 className="card-name">{results[showModal].name}</h2>
                <ContentViewer content={results[showModal].content} />
            </Modal>}
        </div>
    )
}

const ResultCard = ({ result, onClick }) => {
    return (
        <div className="result-card" onClick={onClick}>
            <div className="card-content-wrapper">
                <h2 className="card-name">{result.name}</h2>
                <ContentViewer content={result.content} />
            </div>
        </div>
    )
}

export default ResultPage