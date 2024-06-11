import React, { useState } from 'react';
import { IoSend } from "react-icons/io5";

const ChatInput = ({ sendMessage }) => {
    const [message, setMessage] = useState('');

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

    return (
        <form onSubmit={handleSubmit} className="bg-custom-deep-black m-4 rounded-lg p-4 relative">
            <input
                type="text"
                placeholder="Type your message..."
                value={message}
                onChange={handleChange}
                className="w-full border rounded-lg py-2 px-4 focus:outline-none focus:border-custom-border-light-blue text-custom-text-black"
            />
            <button type="submit" className="absolute right-10 top-7">
                <IoSend className={`text-custom-text-black h-5 w-5 ${message.trim() === '' ? 'hidden' : 'block'}`} />
            </button>
        </form>
    );
};

export default ChatInput;
