import React, { useEffect, useState, useRef } from "react";
import AnsiToHtml from "ansi-to-html";
import { Copy, Loader, X } from "lucide-react";
import { Done } from "@mui/icons-material";
import "./ansiErrorDisplay.scss";
import { cleanErrorMessage } from "smartcontract-builder/utils/deploy";
import LoadingButton from "smartcontract-builder/components/buttons";

const AnsiErrorDisplay = ({ errors, className, handleModify, isModify }: { errors: any; className?: string, handleModify?: any, isModify: boolean }) => {


    const [copied, setCopied] = useState(false);
    const [displayText, setDisplayText] = useState("");
    const [isComplete, setIsComplete] = useState(false);
    const outputRef = useRef<HTMLDivElement>(null);
    const ansiToHtml = new AnsiToHtml();


    const copyErrorToClipboard = (): void => {
        try {
            const cleanedError = cleanErrorMessage(errors);
            navigator.clipboard.writeText(cleanedError);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (error) {
            console.error("Error copying to clipboard:", error);
        }
    };

    useEffect(() => {
        const cleanedError = cleanErrorMessage(errors);
        const sentences = cleanedError.split(/\n/).filter(line => line.trim());
        let currentIndex = 0;
        setIsComplete(false);

        const typeWriter = () => {
            if (currentIndex < sentences.length) {
                const displayedSentences = sentences.slice(0, currentIndex + 1);
                setDisplayText(displayedSentences.join('\n'));
                currentIndex++;
                setTimeout(typeWriter, 50);  // Faster typing
            } else {
                setIsComplete(true);
            }
        };

        setDisplayText("");
        typeWriter();
    }, [errors]);

    useEffect(() => {
        if (outputRef.current) {
            outputRef.current.scrollTop = outputRef.current.scrollHeight;
        }
    }, [displayText]);

    const htmlContent = ansiToHtml.toHtml(displayText);

    return (
        <div className={`ansi-error-display ${className || ''}`}>
            <div className="output-header">
                <div className="status-badges">
                    {isComplete && errors.form === 'test' ? (
                        <>
                            <span className={`badge ${errors?.message?.includes('FAIL') ? 'error' : 'success'}`}>
                                {errors?.message?.includes('FAIL') ? 'Failed' : 'Passed'}
                            </span>
                            <span className="badge time">
                                {errors?.message?.match(/Time:\s*([\d.]+)\s*s/)?.[1] || '0.00'}s
                            </span>
                            <span className="badge time modify" onClick={handleModify}>Modify</span>
                        </>
                    ) : (
<<<<<<< HEAD
                        <LoadingButton className="badge time modify" onClick={handleModify} disabled={isModify}>Modify</LoadingButton>
=======
                        <span className="badge time modify" onClick={handleModify} >Modify</span>
>>>>>>> 8d8dd5dc951a7bc2eb475e1a9802e3ae69f2c758
                    )}
                </div>
                <div className="actions">
                    {copied ? (
                        <Done className="copy-icon success" />
                    ) : (
                        <Copy className="copy-icon" onClick={copyErrorToClipboard} />
                    )}
                </div>
            </div>
            <div
                ref={outputRef}
                className="output-content"
                dangerouslySetInnerHTML={{ __html: htmlContent }}
            />
        </div>
    );
};

export default AnsiErrorDisplay;
