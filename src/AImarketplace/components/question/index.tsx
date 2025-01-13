import { useState } from "react";
import { marketplaceContract } from "../../blockchain";
import { capitalizeSentences } from "../../utils";
import './index.scss';
import { useEthersSigner } from "../../../utils/useSigner";

const QuestionAnswer = ({ question, questionId, oracle }: any) => {
    const signer = useEthersSigner();

    const [openPanel, setOpenPanel] = useState<number | null>(null);
    const [isDisabled, setIsDisabled] = useState(true);
    const [answer, setAnswer] = useState<string>(question.answer);

    const updateQuestion = async () => {
        if (!signer) return;

        try {
            console.log('updateQuestion', oracle.id, questionId, answer)
            await marketplaceContract.connect(signer).updateQuestion(oracle.id, questionId, answer);
        } catch (error) {
            console.error('Error updating question:', error);
        }
    };

    const editOnlyOwner = () => {
        if (oracle.owner !== signer._address) return;
        console.log("owner")
        setIsDisabled(false)
    }

    const togglePanel = (panel: number) => {
        setOpenPanel(openPanel === panel ? null : panel);
        setIsDisabled(true);
    };

    return (
        <div className="accordion-container">
            <div className={openPanel === 1 ? 'accordion-item open' : 'accordion-item'}>
                <div className="accordion-header" onClick={() => togglePanel(1)}>
                    <span className="span">{capitalizeSentences(question.question)}</span>
                    <span className={`accordion-icon ${openPanel === 1 ? 'open' : ''}`}>+</span>
                </div>

                {openPanel === 1 && (
                    <div className="accordion-content" onClick={editOnlyOwner} >
                        {
                            isDisabled ? <div className="answer div"  >{capitalizeSentences(answer)}</div>
                                : <textarea
                                    disabled={isDisabled}
                                    rows={5}
                                    value={answer}
                                    onChange={(e) => setAnswer(e.target.value)}
                                    className="answer" />
                        }

                        {oracle && oracle.owner == signer._address && (
                            <>
                                {!isDisabled &&
                                    <button className='question-button' onClick={updateQuestion}>Update Question</button>
                                }
                            </>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default QuestionAnswer;
