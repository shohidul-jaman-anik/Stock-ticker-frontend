import React, { useState, useEffect } from 'react';
import SideNavbar from '@/components/Layout/DashboardLayout/SideNavbar';
import Sidebar from './sidebar';
import ChatMessage from './chatMessage';
import ChatInput from './chatInput';
import Image from "next/image";
import chatLogo from '../../../assets/dashboard/chatLogo.png';
import TrendingTickers from '@/components/TrendingTickers/TrendingTickers';

const ChatBot = () => {
    const [messages, setMessages] = useState([]);
    const [sidebarOpen, setSidebarOpen] = useState(true);

    useEffect(() => {
        const fetchFakeMessages = async () => {
            const messages = [
                { text: "Hello, how can I help you?", sender: "bot" },
                { text: "I'm interested in learning more about AI4Finance.", sender: "user" },
                { text: "Sure, let me provide you with some information.", sender: "bot" },
                { text: "That would be great, thank you!", sender: "user" },
                { text: "AI4Finance is a leading provider of AI solutions for financial institutions.", sender: "bot" },
                { text: "We offer cutting-edge technology to optimize financial processes and improve decision-making.", sender: "bot" },
                { text: "Sounds impressive! Are there any specific use cases you specialize in?", sender: "user" },
                { text: "Yes, we specialize in fraud detection, risk assessment, algorithmic trading, and customer service automation, among others.", sender: "bot" },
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
        <div className="flex">
            <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
            <div style={{ height: 'calc(100vh - 8rem)' }} className="flex-grow bg-custom-black flex flex-col justify-between">
                <div className="bg-custom-black p-4 flex items-center gap-4">
                    <button onClick={toggleSidebar} className="text-white focus:outline-none md:hidden">
                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            {sidebarOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                            )}
                        </svg>
                    </button>
                    <h1 className="md:text-md text-sm font-bold text-white">Chat with AI4Finance</h1>
                </div>
                <div className="flex-grow overflow-y-auto px-4 py-2">
                    {messages?.length > 0 ? (
                        messages.map((msg, index) => (
                            <ChatMessage key={index} message={msg?.text} sender={msg?.sender} />
                        ))
                    ) : (
                        <div className="flex justify-center items-center rounded-lg h-full">
                            <Image
                                src={chatLogo}
                                alt="news img"
                                className="lg:w-[300px] lg:h-[300px] w-32 h-32 object-cover"
                            />
                        </div>
                    )}
                </div>
                <ChatInput sendMessage={sendMessage} />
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