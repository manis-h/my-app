import React from 'react';

const ChatMessage = ({ message, isCurrentUser }) => {
  return (
    <div className={`flex ${isCurrentUser ? 'justify-end' : 'justify-start'} mb-4`}>
      <div className={`relative max-w-[75%] rounded-lg py-2 px-4 shadow-md ${
        isCurrentUser 
          ? 'bg-blue-500 text-white rounded-br-none' 
          : 'bg-gray-200 text-black rounded-bl-none'
      }`}>
        <p>{message}</p>
        
      </div>
    </div>
  );
};

export default ChatMessage;
