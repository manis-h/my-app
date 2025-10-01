import React, { useRef, useEffect } from 'react';
import ChatMessage from './ChatMessage';

const MessageList = ({ messages, currentUser }) => {
  const messageEndRef = useRef(null);
console.log({messages})
  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4">
      {messages?.length>0
      ?messages.map((msg, index) => (
        <ChatMessage
          key={index}
          message={msg}
          isCurrentUser={msg.authorId === currentUser.id}
        />
      )):""}
      <div ref={messageEndRef} />
    </div>
  );
};

export default MessageList;
