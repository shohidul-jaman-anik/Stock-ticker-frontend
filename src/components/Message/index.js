import { ChangeEventHandler, KeyboardEventHandler } from "react";
import TextareaAutosize from "react-textarea-autosize";
import { FaArrowUp } from "react-icons/fa";
// import Image from "@/components/Image";
import AddFile from "./AddFile";
import Files from "./Files";
import { useState } from "react";

const Message = ({
  value,
  onSend,
  onChange,
  placeholder,
  image,
  document,
  disabled,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const stylesButton = "absolute right-3 w-10 h-10";
  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey && !disabled) {
      event.preventDefault();
      onSend();
    }
  };

  const handleHeightChange = (height) => {
    if (height > 50) {
      setIsExpanded(true);
    } else {
      setIsExpanded(false);
    }
  };

  return (
    <div className="relative z-5 md:px-4 px-0 md:pb-0 lg:w-[41.6vw] md:w-[60vw] w-[78vw] mx-auto"> 

      <div className={`relative z-2 md:ml-[12px] border-2 border-n-5 dark:bg-custom-deep-black bg-[#F3F5F7] overflow-hidden mb-0 ${isExpanded ? 'rounded-3xl' : 'rounded-full'}`}>
        {(image || document) && <Files image={image} document={document} />}
        <div className="relative flex items-center py-3 px-10 text-0">
          {/* <AddFile /> */}
          <TextareaAutosize
            className="w-full bg-transparent body2 text-[#141718] outline-none resize-none placeholder:text-n-[#141718] dark:text-custom-text-white dark:placeholder:text-custom-gray"
            maxRows={8}
            autoFocus
            value={value}
            onChange={onChange}
            onKeyDown={handleKeyDown}
            placeholder={placeholder || "Ask anything"}
            disabled={disabled}
            onHeightChange={handleHeightChange}
          />
          <button
            className={`${stylesButton} ${
              value === "" || disabled ? "cursor-not-allowed" : "opacity-100 cursor-pointer"
            } bg-custom-black dark:bg-[#444444] hover:dark:bg-[#6C7275] rounded-full w-7 h-7 transition-colors mr-1`}
            disabled={value === ""}
          >
            <FaArrowUp className="fill-n-1 mx-auto text-[#000000]" />
          </button>

          {/* {value === "" ? (
                        <button className={`${stylesButton}`}>
                            <Icon
                                className="fill-n-4 transition-colors group-hover:fill-primary"
                                name="recording"
                            />
                        </button>
                    ) : (
                        <button
                            className={`${stylesButton} bg-primary rounded-xl transition-colors hover:bg-primary/90`}
                        >
                            <Icon className="fill-n-1" name="arrow-up" />
                        </button>
                    )} */}
        </div>
      </div>
      {/* <div className="relative mt-2 px-5 py-1 bg-n-3 rounded-xl text-0 dark:bg-n-7">
                <Image
                    src="/images/audio-1.svg"
                    width={614}
                    height={39}
                    alt="Audio"
                />
            </div> */}
      {/* <div className="relative mt-2 px-4.5 py-2.5 rounded-xl border-2 border-accent-1 text-accent-1 md:py-1">
                Sorry, voice recognition failed. Please try again or contact
                support.
            </div> */}
    </div>
  );
};

export default Message;