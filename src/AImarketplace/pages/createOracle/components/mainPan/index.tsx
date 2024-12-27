import React, { useState, useContext } from "react";
import QuestionAnswer from "../../../../components/question";
import useQuestions from "../../../../hooks/useQuestions";
import TextField from "../../../../components/textField";
import useOracle from "../../../../hooks/useOracle";
import Modal from "../../../../components/modal";
import "./index.scss";
import Button from "../../../../components/button";
import Oracle from "../../../oracleLists/components/oracle";

const MainPanel = ({ oracle }) => {

    const { id } = oracle;
    const { questions } = useQuestions();
    const { addQuestion } = useOracle({ id });

    const [answer, setAnswer] = useState('');
    const [question, setQuestion] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);


    const openModal = () => setIsModalOpen(true);
    const closeModal = () => setIsModalOpen(false);

    const addtoQuestion = async () => {
        console.log({ answer })
        await addQuestion(question, answer);
        setAnswer("");
        setQuestion("");
        closeModal();
    }

    return (
        <div className='main-panel'>
            <div className="questions">
                <button className='question-button' onClick={openModal}>addQuestion</button>

                {
                    questions && questions.map((question, index) =>
                        question.oracleId == oracle.id ?
                            <QuestionAnswer key={index} question={question} oracle={oracle} questionId={question.id} />
                            : " "
                    )
                }

            </div>
            <div>
                <Oracle oracle={oracle} />
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={closeModal}
                title={"Add New Question"}
            >
                <div>

                    <TextField
                        value={question}
                        tagType={"input"}
                        type={"text"}
                        label={"question please"}
                        onChange={(e) => setQuestion(e.target.value)}
                    />

                    <TextField
                        value={answer}
                        tagType={"input"}
                        type={"text"}
                        label={"answer please"}
                        onChange={(e) => setAnswer(e.target.value)}
                    />
                    <Button onClick={addtoQuestion} value={"Add Question"} />
                </div>
            </Modal>
        </div>
    )
}

export default MainPanel;