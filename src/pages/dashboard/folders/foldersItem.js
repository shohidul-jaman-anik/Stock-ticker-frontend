// NotificationItem.js
import React, { useState, useEffect } from 'react';
import Image from "next/image";
import { BsThreeDots } from "react-icons/bs";
import Modal from "@/components/Modal";
import { FaFolder } from "react-icons/fa";
import { IoCloseSharp } from "react-icons/io5";
import { FaCloudUploadAlt } from "react-icons/fa";
import folder from '../../../assets/dashboard/folder-remove.png';


const FoldersItem = ({ data, handleCreateFolder, folderName, setFolderName, folderDescription, setFolderDescription }) => {
    const [visibleSettings, setVisibleSettings] = useState(false);

    const handleEmpty = ()=>{
        setFolderName('');
        setFolderDescription('');
    }

    return (
        <div className="shadow dark:bg-custom-black bg-custom-bg-white dark:text-custom-text-white text-custom-text-black rounded-md md:p-4 p-3 lg:mb-4 mb-2 flex justify-between">
            <div
                className="flex items-center w-full">
                {/* <div class="flex mr-3 -space-x-2">
                    {data?.images?.slice(0, 3).map((image, index) => (
                        <div key={image?._id} className="rounded-lg overflow-hidden">
                            <Image
                                src={image}
                                height="8"
                                width="8"
                                alt={`Image ${index + 1}`}
                                className="lg:w-8 lg:h-8 h-6 w-6 object-contain"
                            />
                        </div>
                    ))}
                </div> */}
                <div onClick={() => setVisibleSettings(true)} className="flex flex-col flex-wrap cursor-pointer">
                    <h1 className="text-sm md:text-[16px] font-semibold">{data?.title}</h1>
                    <p className="text-sm text-custom-gray font-medium lg:mt-2 mt-1">{data?.subTitle}</p>
                </div>
                <Modal
            className="md:!p-0"
            classWrap={`md:min-h-screen-ios md:rounded-none md:pb-8`}
            classButtonClose="absolute top-6 right-6 w-10 h-10 rounded-full bg-n-5 dark:bg-n-4/25 dark:fill-n-4 dark:hover:fill-n-1 md:right-5"
            visible={visibleSettings}
            onClose={() => setVisibleSettings(false)}
          >
            <div className="p-8">
                    <div className='flex items-center justify-between'>
                        <div className="flex itmes-center border-b pb-2 md:pb-3 w-full border-custom-border-light-blue">
                            {/* <FaFolder className="h-5 w-5 md:h-8 md:w-8 text-custom-light-blue" /> */}
                            <h1 className="md:mt-1 text-sm font-medium capitalize lg:text-xl">Create Folder</h1>
                        </div>
                        {/* <div onClick={() => setVisibleSettings(false)} className="modal-action">
                            <label onClick={handleEmpty} htmlFor="my_modal_6" className="cursor-pointer absolute right-2 top-2"><IoCloseSharp className="w-8 h-8" /></label>
                        </div> */}
                    </div>
                    <div className="mb-14">
                        <div className="mt-3 sm:mt-6 mb-3 sm:mb-4">
                            <label htmlFor="folderName" className="text-sm md:text-lg block font-medium text-custom-text-white">Name</label>
                            <input
                                id="folderName"
                                type="text"
                                value={folderName}
                                onChange={(e) => setFolderName(e.target.value)}
                                placeholder="Folder Name"
                                className="block w-full mt-1 rounded-md border px-4 py-2 border-custom-border-light-blue outline-none bg-custom-black focus:border-custom-bg-hover-blue"
                            />
                        </div>
                        <div className="mt-3 sm:mt-6 mb-3 sm:mb-4">
                            <label htmlFor="folderName" className="text-sm md:text-lg block font-medium text-custom-text-white">Description</label>
                            <input
                                id="folderName"
                                type="text"
                                value={folderDescription}
                                onChange={(e) => setFolderDescription(e.target.value)}
                                placeholder="Folder Description"
                                className="block w-full mt-1 rounded-md border px-4 py-2 border-custom-border-light-blue outline-none bg-custom-black focus:border-custom-bg-hover-blue"
                            />
                        </div>
                    </div>
                    <div className="flex justify-end gap-2">
                        <label onClick={() => setVisibleSettings(false)} htmlFor="my_modal_6" className="border-custom-border-light-blue border bg-custom-light-blue hover:bg-custom-bg-hover-blue text-custom-text-white hover:font-semibold sm:px-8 sm:py-2 py-1 px-3 text-sm sm:text-md rounded-sm transition duration-300 font-bold cursor-pointer">Cancel</label>
                        <button onClick={handleCreateFolder} className="border-custom-border-light-blue border bg-custom-light-blue hover:bg-custom-bg-hover-blue text-custom-text-white hover:font-semibold sm:px-8 sm:py-2 py-1 px-3 text-sm sm:text-md rounded-sm transition duration-300 font-bold cursor-pointer">
                            Create
                        </button>
                    </div>
                </div>
          </Modal>
            </div>
            {/* <div className="hover:bg-custom-bg-gray w-fit h-fit px-[7px] py-[0.8px] rounded-2xl md:ml-5 ml-3 cursor-pointer">
                <BsThreeDots className="text-center"/>
            </div> */}
        </div>
    );
};

export default FoldersItem;
