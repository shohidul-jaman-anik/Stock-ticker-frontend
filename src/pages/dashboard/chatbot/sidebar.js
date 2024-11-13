import React from 'react';
import { FaUser, FaHistory, FaComment } from 'react-icons/fa';
import user from '../../../assets/dashboard/user1.jpg';
import Image from "next/image";
import { IoMdClose } from "react-icons/io";

const Sidebar = ({ isOpen, toggleSidebar }) => {
    const historyData = [
        { _id: 1, message: 'Hello there!' },
        { _id: 2, message: 'How can I help you?' },
    ];

    const userInfo = {
        username: 'Michael',
        userProfile: user,
    };

    const handleNewChat = () => {
        const newMessage = prompt('Enter your message:');
        if (newMessage) {
            setChats(prevChats => [...prevChats, { _id: Date.now(), message: newMessage }]);
        }
    };

    return (
        <div className={`absolute flex flex-col w-auto md:w-72 h-auto bg-custom-bg-main-white !mr-0 shadow-lg rounded-none overflow-hidden z-10 ${isOpen ? 'translate-x-0' : '-translate-x-full fixed left-0 '} transition-transform duration-300 ease-in-out md:translate-x-0 md:relative md:w-auto`}>
            <div className="md:hidden absolute top-0 right-0">
                <IoMdClose onClick={toggleSidebar} className='h-5 w-5 cursor-pointer text-custom-text-black' />
            </div>
            <div className="flex items-center justify-between px-4 py-[6px] border rounded-lg border-custom-border-gray mt-5 mx-4 cursor-pointer">
                <FaComment className="xl:mr-2 mr-1 xl:w-6 xl:h-6 text-custom-text-black" />
                <h1 className="text-md lg:text-sm xl:text-lg font-bold text-custom-text-black capitalize ">New Chat</h1>
            </div>
            <div className="px-4 py-2 flex-1 overflow-y-auto">
                <h3 className="text-custom-text-black text-md lg:text-sm xl:text-lg mt-1 mb-4 font-medium">History</h3>
                <div>
                    {historyData.map(item => (
                        <div key={item?._id} className="hover:bg-custom-bg-hover-gray  bg-custom-bg-deep-gray rounded-md xl:px-4 px-2 py-2 mb-2 flex items-center cursor-pointer">
                            <FaHistory className="mr-2 text-custom-text-black" />
                            <span className="text-custom-text-black font-medium text-md lg:text-sm xl:text-lg">{item?.message}</span>
                        </div>
                    ))}
                </div>
            </div>
            {/* <div className="flex gap-3 items-center justify-start bg-custom-deep-black rounded-md xl:px-4 px-2 xl:py-[10px] 
            py-2 mx-4 cursor-pointer mb-4">
                <div className="avatar">
                    <div className="lg:w-6 xl:w-12 w-7 rounded-full">
                        <Image
                            src={user}
                            width={35}
                            height={35}
                            layout="responsive"
                            alt="Picture of the author"
                        />
                    </div>
                </div>
                <span className="font-bold text-custom-text-custom-text-black capitalize text-md lg:text-sm xl:text-lg">{userInfo?.username}</span>
            </div> */}
        </div>
    );
};

export default Sidebar;


