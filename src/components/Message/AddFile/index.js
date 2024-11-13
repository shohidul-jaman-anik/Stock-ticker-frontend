import { useState } from "react";
import Modal from "@/components/Modal";
import { FaCirclePlus } from "react-icons/fa6";
import { MdFileUpload } from "react-icons/md";


const AddFile = () => {
    const [visible, setVisible] = useState(false);
    return (
        <>
            <button
                className="group absolute left-4 w-10 h-10 outline-none"
                onClick={() => setVisible(true)}
            >
                <FaCirclePlus
                    className="w-5 h-5 fill-[#7F8689] transition-colors dark:group-hover:fill-n-1 dark:fill-n-8"
                />
            </button>
            <Modal
                classWrap="max-w-[25.2rem] rounded-none bg-transparent"
                classOverlay="bg-n-3/95 dark:bg-n-3/95"
                classButtonClose="hidden"
                visible={visible}
                onClose={() => setVisible(false)}
            >
                <div className="relative p-3 bg-primary rounded-[1.25rem]">
                    <input className="absolute inset-0 opacity-0" type="file" />
                    <div className="px-6 py-14 border-2 border-dashed border-n-1 rounded-xl text-center text-n-1">
                        <div className="flex justify-center items-center w-16 h-16 mx-auto mb-6 bg-n-1 rounded-full">
                            <MdFileUpload />
                        </div>
                        <div className="h5">Upload to inso</div>
                        <div className="base2">
                            You can add prompts after uploading.
                        </div>
                    </div>
                </div>
            </Modal>
        </>
    );
};

export default AddFile;
