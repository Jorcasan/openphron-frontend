import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import React, { useState, useEffect } from 'react';
import { formatText, generateChartCode, parseMessage } from "../../utils";
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import DoneIcon from '@mui/icons-material/Done';
import "./index.scss";

const ContentViewer = ({ content }: { content: any }) => {
    const [copySuccess, setCopySuccess] = useState<boolean>(false);

    const parseContent = parseMessage(content);

    const handleCopyCode = (chartData: string): void => {
        try {
            const codeString: string = generateChartCode(chartData);
            if (!navigator.clipboard) {
                console.log(navigator.clipboard, "ggggg")
                return;
            }

            navigator.clipboard.writeText(codeString)
                .then(() => {
                    setCopySuccess(true);
                })
                .catch((error: Error) => {
                    console.error('Error copying to clipboard:', error);
                    alert('Failed to copy chart code.');
                });
        } catch (error) {
            console.error('Error:', error);
        }
    };

    useEffect(() => {
        if (copySuccess) {
            setTimeout(() => {
                setCopySuccess(false);
            }, 5000);
        };
    }, [copySuccess])

    return (
        <div>
            {parseContent.map((part, index) => {
                if (part.type === "code") {
                    return (
                        <div key={index} > {
                            (copySuccess == false) ? (
                                <div className="copy-button-container" onClick={() => handleCopyCode(part.content)}>
                                    <ContentCopyIcon className="ContentCopyIcon" /><span>Copy</span>
                                </div>

                            ) : (
                                <div className="copy-button-container">
                                    <DoneIcon /><span>Copied!</span>
                                </div>
                            )
                        }
                            <div key={index} style={{ margin: "0.5rem 0" }}>
                                <SyntaxHighlighter language="javascript" style={vscDarkPlus}  >
                                    {part.content}
                                </SyntaxHighlighter>
                            </div>
                        </div>
                    );
                }
                return (
                    <div key={index} style={{ margin: "0.5rem 0" }}>
                        <div dangerouslySetInnerHTML={{ __html: formatText(part.content) }} />
                    </div>
                );
            })}
        </div>
    );
};

export default ContentViewer;