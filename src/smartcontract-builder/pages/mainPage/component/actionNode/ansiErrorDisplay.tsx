import React, { useEffect, useState } from "react";
import AnsiToHtml from "ansi-to-html"; // Library to parse ANSI escape codes
import { Copy } from "lucide-react";
import { Done } from "@mui/icons-material";

const AnsiErrorDisplay = ({ errors }: { errors: string }) => {
    const [copied, setCopied] = useState(false);
    const ansiToHtml = new AnsiToHtml();

    const cleanErrorMessage = (errorMessage: string): string => {
        const regex = /[\\/]{1,2}(\w+)/g;
        return errorMessage.replace(regex, "");
    };

    const copyErrorToClipboard = (): void => {
        try {
            const cleanedError = cleanErrorMessage(errors);
            navigator.clipboard.writeText(cleanedError);
            setCopied(true);
        } catch (error) {
            console.error("Error copying to clipboard:", error);
        }
    };

    useEffect(() => {
        let timeoutId: NodeJS.Timeout;
        if (copied) {
            timeoutId = setTimeout(() => {
                setCopied(false);
            }, 2000);
        }
        return () => {
            if (timeoutId) {
                clearTimeout(timeoutId);
            }
        };
    }, [copied]);

    const htmlContent = ansiToHtml.toHtml(cleanErrorMessage(errors));

    return (
        <div className="ansi-error-display"  >
            {
                copied ? <Done className="copy-icon" />:
                    <Copy className="copy-icon" onClick={copyErrorToClipboard} />
            }
            <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
        </div>
    );
};

export default AnsiErrorDisplay;
