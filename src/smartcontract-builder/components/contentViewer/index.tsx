import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import DoneIcon from "@mui/icons-material/Done";
import { useState, useRef } from "react";

import { formatText, parseMessage } from "smartcontract-builder/utils";
import { copyToClipboard } from "utils";
import AnsiToHtml from "ansi-to-html";
import "./index.scss";

const ContentViewer = ({ content }: { content: any }) => {
  const [isCopied, setIsCopied] = useState<boolean>(false);

  const outputRef = useRef<HTMLDivElement>(null);
  const parseContent = parseMessage(content);

  return (
    <div className="overflow-auto">
      {parseContent.map((part: any, index: number) => {
        if (part.type === "code") {
          return (
            <div key={index}>
              {" "}
              {isCopied === false ? (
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