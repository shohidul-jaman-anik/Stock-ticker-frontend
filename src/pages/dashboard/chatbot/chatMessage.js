import React from 'react';

const ChatMessage = ({ message, sender }) => {
    return (
        <div>
            <div className={`flex justify-${sender === 'user' ? 'end' : 'start'} mb-4`}>
                <div className={`bg-${sender === 'user' ? 'custom-deep-black' : 'custom-bg-sky'} p-3 rounded-lg max-w-md`}>
                    <p className={`text-lg text-${sender === 'user' ? 'custom-text-white' : 'custom-text-black'}`}>{message}</p>
                </div>
            </div>
        </div>
    );
};

export default ChatMessage;
