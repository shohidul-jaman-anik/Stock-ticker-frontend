import React, { useState, useEffect, useRef } from "react";
import SideNavbar from '@/components/Layout/DashboardLayout/SideNavbar';
import Sidebar from './sidebar';
import ChatMessage from './chatMessage';
import ChatInput from './chatInput';
// import Image from "next/image";
import chatLogo from '../../../assets/dashboard/chatLogo.png';
import demoLogo from '../../../assets/dashboard/citadel-logo.png';
import TrendingTickers from '@/components/TrendingTickers/TrendingTickers';


import axios from "axios";
import Message from "@/components/Message";
import AiMessage from "@/components/Message/AiMessage";
import UserMessage from "@/components/Message/UserMessage";
import Image from "@/components/Image";
import { useTheme } from 'next-themes';



const ChatBot = () => {
    const [message, setMessage] = useState('');  // input form
    const [messages, setMessages] = useState([]);
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const messagesEndRef = useRef(null);
    const { theme} = useTheme();

    const handleChange = (e) => {
        setMessage(e.target.value);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (message.trim() !== '') {
            sendMessage(message);
            setMessage('');
        }
    };

    const handleSend = () => {
        handleSubmit(new Event("submit"));
      };      

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [messages]);

    useEffect(() => {
        const fetchFakeMessages = async () => {
            const messages = [
                { text: "Hello, how can I help you?", sender: "Hi" },
                { text: "Pay attention to how authors structure their work, develop characters, and use language. Note what you enjoy and what you would improve.", sender: "How to be a Great Writer, Please give me in details." },
                { text: "Sure, let me provide you with some information.", sender: "bot" },
                { text: "That would be great, thank you!", sender: "What next?" },
                { text: "AI4Finance is a leading provider of AI solutions for financial institutions.", sender: "How do you do?" },
                { text: "We offer cutting-edge technology to optimize financial processes and improve decision-making.", sender: "Wow" },
                { text: "Sounds impressive! Are there any specific use cases you specialize in?", sender: "Can you help me?" },
                { text: "Yes, we specialize in fraud detection, risk assessment, algorithmic trading, and customer service automation, among others.", sender: "Explain funtion, Please!" },
                { text: "That's exactly what I was looking for. Thank you for the information!", sender: "user" },
            ];
            setMessages(messages);
        };

        fetchFakeMessages();
    }, []);

    const sendMessage = (message) => {
        setMessages([...messages, { text: message, sender: 'user' }]);
    };

    const toggleSidebar = () => {
        setSidebarOpen(!sidebarOpen);
    };

    return (
        <div className="overflow-hidden">
            <div className="flex">
            {/* <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} /> */}
            {/* style={{ height: 'calc(100vh - 13rem)' }} */}
            <div className="flex-grow flex flex-col justify-between lg:h-[calc(100vh-13vh)] h-[calc(100vh-5.5rem)]">
                <div className="p-4 flex items-center gap-4">
                    {/* <button onClick={toggleSidebar} className="text-white focus:outline-none md:hidden">
                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            {sidebarOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                            )}
                        </svg>
                    </button> */}
                    {/* <h1 className="md:text-md text-sm font-bold text-white">Chat with AI4Finance</h1> */}
                </div>
                <div className="flex-grow overflow-y-auto px-4 py-2">
{!messages?.length ? (
          <div className="text-center h-full flex items-center justify-center flex-col">
            <div className="flex items-center justify-center h-24">
            <Image
                src={chatLogo}
                alt="inso"
                width={120}
                height={100}
              />
            </div>
            <div
              className="text-3xl leading-[4rem] font-mammoth font-medium 2xl:mb-2"
              style={{ fontSize: "20px", fontWeight: 400 }}
            >
              Chat with AI4Finance
            </div>
          </div>
        ) : (
          <div className="w-full">
            {/* w-[30vw] */}
            <div className="w-[85vw] md:w-[65vw] lg:w-[45vw] mx-auto">
              {messages.map((message, index) => (
                <div key={index}>
                  <div className="flex justify-center">
                        <div className="mt-[6px] ml-[1.5px]">
                          {/* <Image
                            src="https://i.pravatar.cc/150?u=a04258a2462d826712d"
                            alt="inso"
                            width={35}
                            height={35}
                            className="border-2 mr-[18px] rounded-md border-[#E2E2E5] h-auto w-[29px]"
                          /> */}
                          <div className="h-auto w-[29px] mr-[10px]"></div>
                        </div>
                        <UserMessage message={message?.sender} />
                      </div>
                  <div className="flex justify-center">
                    <div className="pr-[34px] mt-[3px]">
                      <Image
                        src={
                          theme === "dark"
                            ? "/images/logo1.png"
                            : "/images/chat-logo.jpg"}              
                        alt="tikr"
                        width={30}
                        height={30}
                        className="rounded-lg"
                      />
                    </div>
                    <AiMessage
                      message={message?.text}
                      isComplete={message?.isComplete}
                    />
                  </div>
                </div>
              ))}
            </div>
            {/* <div ref={messagesEndRef} /> */}
          </div>
        )}
                </div>
                {/* <ChatInput sendMessage={sendMessage} /> */}

                <form onSubmit={handleSubmit}>
        <Message
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onSend={handleSend}
        />
      </form>
            </div>
        </div>
        </div>
    );
};

export default ChatBot;

ChatBot.getLayout = function getLayout(page) {
    return (
        <SideNavbar trendingTickers={<TrendingTickers />}>
            {page}
        </SideNavbar>
    );
};




















// import React, { useState, useEffect } from 'react';
// import SideNavbar from '@/components/Layout/DashboardLayout/SideNavbar';
// import Sidebar from './sidebar';
// import ChatMessage from './chatMessage';
// import ChatInput from './chatInput';
// import Image from "next/image";
// import chatLogo from '../../../assets/dashboard/chatLogo.png';
// import TrendingTickers from '@/components/TrendingTickers/TrendingTickers';

// const ChatBot = () => {
//     const [messages, setMessages] = useState([]);
//     const [sidebarOpen, setSidebarOpen] = useState(true);

//     useEffect(() => {
//         const fetchFakeMessages = async () => {
//             const messages = [
//                 { text: "Hello, how can I help you?", sender: "bot" },
//                 { text: "I'm interested in learning more about AI4Finance.", sender: "user" },
//                 { text: "Sure, let me provide you with some information.", sender: "bot" },
//                 { text: "That would be great, thank you!", sender: "user" },
//                 { text: "AI4Finance is a leading provider of AI solutions for financial institutions.", sender: "bot" },
//                 { text: "We offer cutting-edge technology to optimize financial processes and improve decision-making.", sender: "bot" },
//                 { text: "Sounds impressive! Are there any specific use cases you specialize in?", sender: "user" },
//                 { text: "Yes, we specialize in fraud detection, risk assessment, algorithmic trading, and customer service automation, among others.", sender: "bot" },
//                 { text: "That's exactly what I was looking for. Thank you for the information!", sender: "user" },
//             ];
//             setMessages(messages);
//         };

//         fetchFakeMessages();
//     }, []);

//     const sendMessage = (message) => {
//         setMessages([...messages, { text: message, sender: 'user' }]);
//     };

//     const toggleSidebar = () => {
//         setSidebarOpen(!sidebarOpen);
//     };

//     return (
//         <div className="overflow-hidden">
//             <div className="flex">
//             <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
//             <div style={{ height: 'calc(100vh - 8rem)' }} className="flex-grow bg-custom-black flex flex-col justify-between">
//                 <div className="bg-custom-black p-4 flex items-center gap-4">
//                     <button onClick={toggleSidebar} className="text-white focus:outline-none md:hidden">
//                         <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                             {sidebarOpen ? (
//                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                             ) : (
//                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
//                             )}
//                         </svg>
//                     </button>
//                     <h1 className="md:text-md text-sm font-bold text-white">Chat with AI4Finance</h1>
//                 </div>
//                 <div className="flex-grow overflow-y-auto px-4 py-2">
//                     {messages?.length > 0 ? (
//                         messages.map((msg, index) => (
//                             <ChatMessage key={index} message={msg?.text} sender={msg?.sender} />
//                         ))
//                     ) : (
//                         <div className="flex justify-center items-center rounded-lg h-full">
//                             <Image
//                                 src={chatLogo}
//                                 alt="news img"
//                                 className="lg:w-[300px] lg:h-[300px] w-32 h-32 object-cover"
//                             />
//                         </div>
//                     )}
//                 </div>
//                 <ChatInput sendMessage={sendMessage} />
//             </div>
//         </div>
//         </div>
//     );
// };

// export default ChatBot;

// ChatBot.getLayout = function getLayout(page) {
//     return (
//         <SideNavbar trendingTickers={<TrendingTickers />}>
//             {page}
//         </SideNavbar>
//     );
// };