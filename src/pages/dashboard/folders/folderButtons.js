import React, { useState } from 'react';
import { FaFolder } from "react-icons/fa";
import { IoCloseSharp } from "react-icons/io5";
import { FaCloudUploadAlt } from "react-icons/fa";
import folder from '../../../assets/dashboard/folder-remove.png';
import Image from "next/image";
import Modal from "@/components/Modal";

const FolderButton = ({ handleCreateFolder, setFolderImage, folderName, setFolderName }) => {
    const [folderFitImage, setFolderFitImage] = useState('');

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        console.log(file);
        const reader = new FileReader();
        reader.onload = () => {
            setFolderImage(reader.result);
            setFolderFitImage(reader.result);
        };
        reader.readAsDataURL(file);
    };

    const handleEmpty = ()=>{
        setFolderName('');
        setFolderFitImage('');
    }

    return (
        <div className="flex flex-wrap md:gap-5 gap-3 items-center justify-start py-6">
            <label
                htmlFor="my_modal_6"
                className="border-custom-border-light-blue border bg-custom-light-blue hover:bg-custom-bg-hover-blue text-custom-text-white hover:font-semibold sm:px-8 sm:py-2 py-1 px-3 text-sm sm:text-md rounded-lg transition duration-300 font-bold uppercase cursor-pointer"
            >
                Create
            </label>

            <input type="checkbox" id="my_modal_6" className="modal-toggle" />
            <div className="modal" role="dialog">
                <div className="modal-box bg-custom-black text-custom-text-white ">
                    <div className='flex items-center justify-between'>
                        <div className="flex itmes-center border-b pb-2 md:pb-3 w-full border-custom-border-light-blue">
                            <FaFolder className="h-5 w-5 md:h-8 md:w-8 text-custom-light-blue" />
                            <h1 className="ml-2 md:mt-1 md:ml-3 text-sm font-medium capitalize lg:text-xl">Create Folder</h1>
                        </div>
                        <div className="modal-action">
                            <label onClick={handleEmpty} htmlFor="my_modal_6" className="cursor-pointer absolute right-2 top-2"><IoCloseSharp className="w-8 h-8" /></label>
                        </div>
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
                        <div className="md:w-[131px] md:h-[82px] w-28 h-20 md:rounded-xl rounded-lg bg-custom-bg-white overflow-hidden md:my-3 my-2">
                            <Image
                                src={folderFitImage ? folderFitImage : folder}
                                height={150}
                                width={100}
                                alt="news img"
                                className="md:w-[131px] md:h-[82px] w-28 h-20 object-cover"
                            />
                        </div>
                        <div class="flex w-full items-center">
                            <label class="flex gap-3 items-center px-1 bg-custom-black text-blue rounded-lg shadow-lg tracking-wide cursor-pointer">
                                <FaCloudUploadAlt className="w-8 h-8"/>
                                <span class="mt-1 text-base md:text-md font-medium leading-normal">Add Image</span>
                                <input onChange={handleImageChange} type='file' class="hidden" />
                            </label>
                        </div>
                    </div>
                    <div className="flex justify-end gap-2">
                        <label onClick={handleEmpty} htmlFor="my_modal_6" className="border-custom-border-light-blue border bg-custom-light-blue hover:bg-custom-bg-hover-blue text-custom-text-white hover:font-semibold sm:px-8 sm:py-2 py-1 px-3 text-sm sm:text-md rounded-sm transition duration-300 font-bold cursor-pointer">Cancel</label>
                        <button onClick={handleCreateFolder} className="border-custom-border-light-blue border bg-custom-light-blue hover:bg-custom-bg-hover-blue text-custom-text-white hover:font-semibold sm:px-8 sm:py-2 py-1 px-3 text-sm sm:text-md rounded-sm transition duration-300 font-bold cursor-pointer">
                            Create
                        </button>
                    </div>
                </div>
            </div>

            <button className="border-custom-border-light-blue border bg-custom-light-blue hover:bg-custom-bg-hover-blue text-custom-text-white hover:font-semibold sm:px-8 sm:py-2 py-1 px-3 text-sm sm:text-md rounded-lg transition duration-300 font-bold uppercase">
                Organize
            </button>
        </div>
    );
};

export default FolderButton;








// import React, { useState } from 'react';
// import { FaFolder } from "react-icons/fa";
// import { IoCloseSharp } from "react-icons/io5";
// import { FaCloudUploadAlt } from "react-icons/fa";
// import folder from '../../../assets/dashboard/folder-remove.png';
// import Image from "next/image";

// const FolderButton = ({ handleCreateFolder, folderImage, setFolderImage, folderName, setFolderName }) => {
//     const [folderFitImage, setFolderFitImage] = useState('');

//     const handleImageChange = (e) => {
//         const file = e.target.files[0];
//         console.log(file);
//         const reader = new FileReader();
//         reader.onload = () => {
//             setFolderImage(reader.result);
//             setFolderFitImage(reader.result);
//         };
//         reader.readAsDataURL(file);
//     };

//     const handleEmpty = ()=>{
//         setFolderName('');
//         setFolderFitImage('');
//     }

//     return (
//         <div className="flex flex-wrap md:gap-5 gap-3 items-center justify-start py-6">
//             <label
//                 htmlFor="my_modal_6"
//                 className="border-custom-border-light-blue border bg-custom-light-blue hover:bg-custom-bg-hover-blue text-custom-text-white hover:font-semibold sm:px-8 sm:py-2 py-1 px-3 text-sm sm:text-md rounded-lg transition duration-300 font-bold uppercase cursor-pointer"
//             >
//                 Create
//             </label>

//             <input type="checkbox" id="my_modal_6" className="modal-toggle" />
//             <div className="modal" role="dialog">
//                 <div className="modal-box bg-custom-black text-custom-text-white ">
//                     <div className='flex items-center justify-between'>
//                         <div className="flex itmes-center border-b pb-2 md:pb-3 w-full border-custom-border-light-blue">
//                             <FaFolder className="h-5 w-5 md:h-8 md:w-8 text-custom-light-blue" />
//                             <h1 className="ml-2 md:mt-1 md:ml-3 text-sm font-medium capitalize lg:text-xl">Create Folder</h1>
//                         </div>
//                         <div className="modal-action">
//                             <label onClick={handleEmpty} htmlFor="my_modal_6" className="cursor-pointer absolute right-2 top-2"><IoCloseSharp className="w-8 h-8" /></label>
//                         </div>
//                     </div>
//                     <div className="mb-14">
//                         <div className="mt-3 sm:mt-6 mb-3 sm:mb-4">
//                             <label htmlFor="folderName" className="text-sm md:text-lg block font-medium text-custom-text-white">Name</label>
//                             <input
//                                 id="folderName"
//                                 type="text"
//                                 value={folderName}
//                                 onChange={(e) => setFolderName(e.target.value)}
//                                 placeholder="Folder Name"
//                                 className="block w-full mt-1 rounded-md border px-4 py-2 border-custom-border-light-blue outline-none bg-custom-black focus:border-custom-bg-hover-blue"
//                             />
//                         </div>
//                         <div className="md:w-[131px] md:h-[82px] w-28 h-20 md:rounded-xl rounded-lg bg-custom-bg-white overflow-hidden md:my-3 my-2">
//                             <Image
//                                 src={folderFitImage ? folderFitImage : folder}
//                                 height={150}
//                                 width={100}
//                                 alt="news img"
//                                 className="md:w-[131px] md:h-[82px] w-28 h-20 object-cover"
//                             />
//                         </div>
//                         <div class="flex w-full items-center">
//                             <label class="flex gap-3 items-center px-1 bg-custom-black text-blue rounded-lg shadow-lg tracking-wide cursor-pointer">
//                                 <FaCloudUploadAlt className="w-8 h-8"/>
//                                 <span class="mt-1 text-base md:text-md font-medium leading-normal">Add Image</span>
//                                 <input onChange={handleImageChange} type='file' class="hidden" />
//                             </label>
//                         </div>
//                     </div>
//                     <div className="flex justify-end gap-2">
//                         <label onClick={handleEmpty} htmlFor="my_modal_6" className="border-custom-border-light-blue border bg-custom-light-blue hover:bg-custom-bg-hover-blue text-custom-text-white hover:font-semibold sm:px-8 sm:py-2 py-1 px-3 text-sm sm:text-md rounded-sm transition duration-300 font-bold cursor-pointer">Cancel</label>
//                         <button onClick={handleCreateFolder} className="border-custom-border-light-blue border bg-custom-light-blue hover:bg-custom-bg-hover-blue text-custom-text-white hover:font-semibold sm:px-8 sm:py-2 py-1 px-3 text-sm sm:text-md rounded-sm transition duration-300 font-bold cursor-pointer">
//                             Create
//                         </button>
//                     </div>
//                 </div>
//             </div>

//             <button className="border-custom-border-light-blue border bg-custom-light-blue hover:bg-custom-bg-hover-blue text-custom-text-white hover:font-semibold sm:px-8 sm:py-2 py-1 px-3 text-sm sm:text-md rounded-lg transition duration-300 font-bold uppercase">
//                 Organize
//             </button>
//         </div>
//     );
// };

// export default FolderButton;
