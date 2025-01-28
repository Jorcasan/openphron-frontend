import React, { useEffect, useState, useRef, useContext } from "react";
import AnsiToHtml from "ansi-to-html";
import { Copy, Loader } from "lucide-react";
import { Done } from "@mui/icons-material";
import { cleanErrorMessage } from "smartcontract-builder/utils/deploy";
import { ContractContext } from "smartcontract-builder/context";
import "./ansiErrorDisplay.scss";

interface AnsiErrorDisplayProps {
    errors: any;
    className?: string;
    handleModify?: any;
}

const AnsiErrorDisplay = (props: AnsiErrorDisplayProps) => {
    const { errors, className, handleModify } = props;
    const { state } = useContext(ContractContext) as ContractContextValue;
    const outputRef = useRef<HTMLDivElement>(null);
    const ansiToHtml = new AnsiToHtml();

    const [copied, setCopied] = useState(false);
    const [displayText, setDisplayText] = useState("");
    const [isComplete, setIsComplete] = useState(false);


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
                            <span className="badge time modify" onClick={handleModify}>
                                {state.isLoading ? <Loader className="w-4 h-4 animate-spin" /> : 'Modify'}
                            </span>
                        </>
                    ) : (
                        <span className="badge time modify" onClick={handleModify}>
                            {state.isLoading ? <Loader className="w-4 h-4 animate-spin" /> : 'Modify'}
                        </span>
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
