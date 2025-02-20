import React, { useState } from "react";
import { Copy } from "lucide-react";
import { Done } from "@mui/icons-material";
import { Button, Dialog, DialogContent, DialogTitle, Switch } from "@mui/material";

import { coldarkDark, vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import { coldarkCold, oneLight, } from "react-syntax-highlighter/dist/esm/styles/prism";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { NodeJsCode, TypeScriptCode } from "api-key/utils";
import { copyToClipboard } from "utils";
import './index.scss';

interface CodeModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    content: string;
}

const CodeModal = (props: CodeModalProps) => {
    const { isOpen, onClose, title, content } = props;
    const [darkMode, setDarkMode] = useState(false);
    const [isNodeJs, setIsNodeJs] = useState(false);
    const [isCopied, setIsCopied] = useState(false);

    const code = isNodeJs ? NodeJsCode : TypeScriptCode;

    return (
        <Dialog open={isOpen} onClose={onClose} className="code-modal">
            <DialogContent className="modal-content">
                <DialogTitle className="title" >
                    {`${title} with ${isNodeJs ? 'Node.js' : 'TypeScript'}?`}
                    <Switch className="dark-mode-switch" checked={darkMode} onChange={() => setDarkMode(!darkMode)} />
                </DialogTitle>
                <Button variant="contained" color={isNodeJs ? 'success' : 'info'} size='small' onClick={() => setIsNodeJs(!isNodeJs)}>
                    {isNodeJs ? 'TS' : 'JS'}
                </Button>
                {
                    isCopied ? <Done className="copy-icon" /> : <Copy onClick={() => copyToClipboard(code, setIsCopied, "Code copied to clipboard!")} className="copy-icon" />
                }
                <div className="code" >
                    <SyntaxHighlighter language="javascript" style={darkMode ? coldarkDark : oneLight}>
                        {code}
                    </SyntaxHighlighter>
                </div>
            </DialogContent>
        </Dialog>
    )
}

export default CodeModal;