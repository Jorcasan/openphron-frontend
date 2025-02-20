import { useEffect, useState } from "react";

import {
  Accordion,
  AccordionItem,
  AccordionContent,
  AccordionTrigger,
} from "components/ui/accordion";
import { capitalizeSentences } from "AImarketplace/utils";
import useOracle from "AImarketplace/hooks/useOracle";
import { Copy } from "lucide-react";
import { copyToClipboard } from "utils";
import { Input } from "components/ui/input";
import { useEthersSigner } from "utils/useSigner";
import { Textarea } from "components/ui/textarea";
import { Button } from "components/ui/button";
import "./index.scss";

const QuestionAnswer = ({ question, oracle }: any) => {
  const { signer } = useEthersSigner();
  const { updateQuestion } = useOracle();

  const [openPanel, setOpenPanel] = useState<number | null>(null);
  const [answer, setAnswer] = useState<string>(question.answer);
  const [ques, setQues] = useState<string>(question.question);
  const [isCopied, setIsCopied] = useState(false);
  const [isDisabled, setIsDisabled] = useState(true);
  const [isChanged, setIsChanged] = useState(false);

  const handleUpdateQuestion = async () => {
    if (!signer) return;

    try {
      const data = {
        id: question.id,
        oracleId: oracle.id,
        question: ques,
        answer,
      };
      isChanged && await updateQuestion(data);
      setIsDisabled(true);
    } catch (error) {
      console.error("Error updating question:", error);
    }
  };

  const editOnlyOwner = () => {
    if (!signer) return;

    if (oracle.owner !== (signer && signer._address)) return;
    console.log("owner");
    setIsDisabled(false);
  };

  const togglePanel = (panel: number) => {
    setOpenPanel(openPanel === panel ? null : panel);
    setIsDisabled(true);
  };

  useEffect(() => {
    if (ques !== question.question || answer !== question.answer) {
      setIsChanged(true);
    } else {
      setIsChanged(false);
    }
  }, [ques, answer]);

  return (
    // <div className="accordion-container">
    //   <div
    //     className={openPanel === 1 ? "accordion-item open" : "accordion-item"}
    //   >
    //     <div className="accordion-header" onClick={() => togglePanel(1)}>
    //       <span className="span">{capitalizeSentences(question.question)}</span>
    //       <span className={`accordion-icon ${openPanel === 1 ? "open" : ""}`}>
    //         +
    //       </span>
    //     </div>

    //     {openPanel === 1 && (
    //       <div className="accordion-content" onClick={editOnlyOwner}>
    //         {isDisabled ? (
    //           <div className="answer div">{capitalizeSentences(answer)}</div>
    //         ) : (
    //           <textarea
    //             disabled={isDisabled}
    //             rows={5}
    //             value={answer}
    //             onChange={(e) => setAnswer(e.target.value)}
    //             className="answer"
    //           />
    //         )}

    //         {oracle && oracle.owner == signer._address && (
    //           <>
    //             {!isDisabled && (
    //               <Button onClick={updateQuestion}>Update Question</Button>
    //             )}
    //           </>
    //         )}
    //       </div>
    //     )}
    //   </div>
    // </div>

    <Accordion type="single" collapsible>
      <AccordionItem
        value="item-1"
        className="bg-gradient-to-r from-purple-100 to-blue-100 rounded-2xl shadow-md overflow-hidden"
      >
        {
          isDisabled ? (
            <AccordionTrigger
              onCanPlay={() => togglePanel(1)}
              className="px-6 py-4 text-left text-primary hover:text-purple-600 font-semibold"
            >
              {ques}
            </AccordionTrigger>
          ) : (
            <Input
              value={ques}
              onChange={(e) => setQues(e.target.value)}
              className="answer border-gray-300 bg-white"
            />
          )
        }
        <AccordionContent
          onDoubleClick={editOnlyOwner}
          className="cursor-pointer flex flex-col space-y-3 px-6 pb-4 text-black/70"
        >
          {isDisabled ? (
            <div className="answer div">{capitalizeSentences(answer)}</div>
          ) : (
            <>
              {
                signer?._address === oracle.owner && (
                  isCopied ? (
                    <div className="text-green-500">Copied!</div>
                  ) : (
                    <Copy size={15} onClick={() => copyToClipboard(question.id, setIsCopied)} />
                  )
                )
              }
              <Textarea
                disabled={isDisabled}
                rows={5}
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                className="answer border-gray-300 bg-white"
              />
            </>
          )}

          {oracle && oracle.owner === (signer && signer._address) && (
            <>
              {!isDisabled && (
                <Button onClick={handleUpdateQuestion}>
                  {isChanged ? "Update Question" : "Close"}
                </Button>
              )}
            </>
          )}
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

export default QuestionAnswer;