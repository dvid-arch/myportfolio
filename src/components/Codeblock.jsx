// CodeBlock.jsx
import React from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";

const CodeBlock = ({ language = "javascript", code }) => {
  return (
    <SyntaxHighlighter
      language={language}
      style={vscDarkPlus}
      customStyle={{
        borderRadius: "8px",
        marginTop:'24px',
        marginBottom:'24px',
        padding: "1rem",
        fontSize: "0.9rem",
        backgroundColor: "#0d1b2a" // optional to match screenshot
      }}
    >
      {code}
    </SyntaxHighlighter>
  );
};

export default CodeBlock;
