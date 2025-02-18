import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import { useState, useRef, useEffect } from "react";
import DoneIcon from "@mui/icons-material/Done";

import { formatText, parseMessage } from "../../utils";
import { copyToClipboard } from "utils";
import AnsiToHtml from "ansi-to-html";
import "./index.scss";

interface ContentViewerProps {
  content: any;
  isTypingMessage?: boolean;
}

const ContentViewer = ({ content, isTypingMessage = false }: ContentViewerProps) => {
  const [isCopied, setIsCopied] = useState<boolean>(false);

  const outputRef = useRef<HTMLDivElement>(null);
  const parseContent = parseMessage(content);

  return (
    <div className="overflow-auto">
      {parseContent.map((part, index) => {
        if (part.type === "code") {
          return (
            <div key={index}>
              {" "}
              {isCopied == false ? (
                <div
                  className="copy-button-container"
                  onClick={() => copyToClipboard(part.content, setIsCopied, "Code copied to clipboard")}
                >
                  <ContentCopyIcon className="ContentCopyIcon" />
                  <span>Copy</span>
                </div>
              ) : (
                <div className="copy-button-container">
                  <DoneIcon />
                  <span>Copied!</span>
                </div>
              )}
              <div key={index} ref={outputRef}>
                <SyntaxHighlighter language="javascript" style={vscDarkPlus}>
                  {part.content}
                </SyntaxHighlighter>
              </div>
            </div>
          );
        }
        const ansiToHtml = new AnsiToHtml();
        const htmlContent = ansiToHtml.toHtml(formatText(part.content));

        return (
          <div key={index}>
            <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
          </div>
        );
      })}
    </div>
  );
};

export default ContentViewer;