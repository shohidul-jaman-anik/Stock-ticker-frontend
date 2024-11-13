import React, { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import DOMPurify from "dompurify";
import Image from "../../Image";
import { PrismLight as SyntaxHighlighter } from "react-syntax-highlighter";
import { tomorrow } from "react-syntax-highlighter/dist/cjs/styles/prism";
import clipboard from "clipboard-js";
import { RiFileCopyLine } from "react-icons/ri";
import { IoMdCheckmark } from "react-icons/io";
// import { useSpeechSynthesis } from "react-speech-kit";
import { FaCircleStop } from "react-icons/fa6";
import { RxSpeakerLoud } from "react-icons/rx";
import { LuCopy } from "react-icons/lu";
import { BiDislike } from "react-icons/bi";
import {
  AiOutlineSync,
} from "react-icons/ai";
import { Tooltip, Button } from "@nextui-org/react";
import TooltipComponent from '@/components/TooltipComponent'

// Import all languages you want to support
import css from "react-syntax-highlighter/dist/cjs/languages/prism/css";
import javascript from "react-syntax-highlighter/dist/cjs/languages/prism/javascript";
import python from "react-syntax-highlighter/dist/cjs/languages/prism/python";
import java from "react-syntax-highlighter/dist/cjs/languages/prism/java";
import php from "react-syntax-highlighter/dist/cjs/languages/prism/php";
import ruby from "react-syntax-highlighter/dist/cjs/languages/prism/ruby";
import swift from "react-syntax-highlighter/dist/cjs/languages/prism/swift";
import typescript from "react-syntax-highlighter/dist/cjs/languages/prism/typescript";
import go from "react-syntax-highlighter/dist/cjs/languages/prism/go";
import rust from "react-syntax-highlighter/dist/cjs/languages/prism/rust";
import kotlin from "react-syntax-highlighter/dist/cjs/languages/prism/kotlin";
import sql from "react-syntax-highlighter/dist/cjs/languages/prism/sql";
import jsx from "react-syntax-highlighter/dist/cjs/languages/prism/jsx";
import json from "react-syntax-highlighter/dist/cjs/languages/prism/json";
import yaml from "react-syntax-highlighter/dist/cjs/languages/prism/yaml";

// Register languages
SyntaxHighlighter.registerLanguage("javascript", javascript);
SyntaxHighlighter.registerLanguage("python", python);
SyntaxHighlighter.registerLanguage("java", java);
SyntaxHighlighter.registerLanguage("php", php);
SyntaxHighlighter.registerLanguage("ruby", ruby);
SyntaxHighlighter.registerLanguage("swift", swift);
SyntaxHighlighter.registerLanguage("typescript", typescript);
SyntaxHighlighter.registerLanguage("go", go);
SyntaxHighlighter.registerLanguage("rust", rust);
SyntaxHighlighter.registerLanguage("kotlin", kotlin);
SyntaxHighlighter.registerLanguage("sql", sql);
SyntaxHighlighter.registerLanguage("jsx", jsx);
SyntaxHighlighter.registerLanguage("json", json);
SyntaxHighlighter.registerLanguage("yaml", yaml);
SyntaxHighlighter.registerLanguage("css", css);

const customStyle = {
  lineHeight: "1.5",
  fontSize: "1rem",
  backgroundColor: "#000000",
  padding: "20px",
  fontSize: "16px",
};

// Component to render code blocks with syntax highlighting
const CodeBlock = ({ language, value }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    clipboard.copy(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="code-block">
      <div className="flex items-center justify-between mx-5 h-12">
        <span className="text-white text-base">{language}</span>
        <div
          onClick={handleCopy}
          className="flex gap-1 items-center cursor-pointer"
        >
          <button className="text-white text-base">
            {copied ? (
              <div className="flex items-center gap-2">
                <IoMdCheckmark className="w-4 h-4 text-white" />
                <span>copied!</span>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <LuCopy className="w-4 h-4 text-white" />
                <span>Copy code</span>
              </div>
            )}
          </button>
        </div>
      </div>
      <SyntaxHighlighter
        language={language}
        style={tomorrow}
        customStyle={customStyle}
        // showLineNumbers
      >
        {value}
      </SyntaxHighlighter>
    </div>
  );
};

const AiMessage = ({ message, isComplete }) => {
  const cleanMessage = DOMPurify.sanitize(message);
  const [copied, setCopied] = useState(false);
  // const { speak, voices, speaking, cancel } = useSpeechSynthesis();
  const [voiceIndex, setVoiceIndex] = useState(0);
  const [rate, setRate] = useState(1);
  const [pitch, setPitch] = useState(1);

  const handleCopy = () => {
    clipboard.copy(cleanMessage);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  // const handleAudioClick = () => {
  //   speak({
  //     text: cleanMessage,
  //     voice: voices[voiceIndex],
  //     rate,
  //     pitch,
  //   });
  // };

  return (
    <div className="flex justify-start items-start w-full mb-4">
      {/* <div className="pr-[35px] mt-[6px]">
        <Image
          // className="mr-4"
          src="/images/inso.png"
          alt="inso"
          width={35}
          height={35}
        />
      </div> */}
      <div className="ai-message dark:text-white text-black w-[92%]">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            code({ node, inline, className, children, ...props }) {
              const match = /language-(\w+)/.exec(className || "");
              const language = match ? match[1] : "";

              return !inline && match ? (
                <CodeBlock
                  language={language}
                  value={String(children).replace(/\n$/, "")}
                  {...props}
                />
              ) : (
                <code className={className} {...props}>
                  {children}
                </code>
              );
            },
          }}
        >
          {cleanMessage}
        </ReactMarkdown>

        {/* Iscomplete && */}
        { isComplete && (
    <div className="flex space-x-[2px] items-center mt-1">
      <TooltipComponent 
      // content={speaking ? "Stop" : "Read Aloud"}
      content="Read Aloud"
      >
        <button
          // onClick={speaking ? cancel : handleAudioClick}
          className="flex items-center p-2 hover:bg-gray-100 hover:dark:bg-n-6 rounded-lg"
        >
          {/* {speaking ? (
            <FaCircleStop className="w-5 h-5 text-gray-600" />
          ) : (
            <RxSpeakerLoud className="w-5 h-5 text-gray-600" />
          )} */}
          <RxSpeakerLoud className="w-5 h-5 text-gray-600 dark:text-n-9" />
        </button>
      </TooltipComponent>
      <TooltipComponent
        content={copied ? "copied" : "Copy"}
      >
        <button
          onClick={handleCopy}
          className="flex items-center p-2 hover:bg-gray-100 hover:dark:bg-n-6 rounded-lg"
        >
          {copied ? (
            <IoMdCheckmark className="w-5 h-5 text-gray-600 dark:text-n-9" />
          ) : (
            <LuCopy className="w-5 h-5 text-gray-600 dark:text-n-9" />
          )}
        </button>
      </TooltipComponent>
      <TooltipComponent content="Regenerate">
        <button className="flex items-center p-2 hover:bg-gray-100 hover:dark:bg-n-6 rounded-lg">
          <AiOutlineSync className="w-5 h-5 text-gray-600 dark:text-n-9" />
        </button>
      </TooltipComponent>
      {/* <TooltipComponent content="Bad response">
        <button className="flex items-center p-2 hover:bg-gray-100 hover:dark:bg-n-6 rounded-lg">
          <BiDislike className="w-5 h-5 text-gray-600 dark:text-n-9" />
        </button>
      </TooltipComponent> */}
    </div>
  )}
      </div>
    </div>
  );
};

export default AiMessage;