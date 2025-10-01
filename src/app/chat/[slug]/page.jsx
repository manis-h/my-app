"use client"
import MessageInput from '@/components/MessageInput';
import MessageList from '@/components/MessageList';
import axios from 'axios';
import { useParams } from 'next/navigation';
import React, { useState, useEffect } from 'react';

const currentUser = { id: 'user1', name: 'Manish' };
const otherUser = { id: 'user2', name: 'Chatbot' };

const initialMessages = [
  'Loading...',
];

const Chat = () => {
  const [messages, setMessages] = useState(initialMessages);
const params = useParams()
  useEffect(() => {
    if (messages.length > initialMessages.length && messages[messages.length - 1].authorId === currentUser.id) {
      setTimeout(() => {
        const newMessage = {
          text: 'Thanks for your message. I am a demo bot!',
          authorId: otherUser.id,
          timestamp: new Date(),
        };
        setMessages((prevMessages) => [...prevMessages, newMessage]);
      }, 1000);
    }
  }, [messages]);

  const handleSendMessage = (text) => {
   
    setMessages((prevMessages) => [...prevMessages, text]);
  };
const getMessage = async()=>{
  const data = await axios.post('http://192.168.1.136:8000/chat',{query:"string",collection_name:params?.slug})
  console.log({data:data?.data?.sources})
  const array = data?.data?.sources?.map((item)=>{
    return item?.snippet
  })
  console.log({array})
  setMessages(array)
}
useEffect(()=>{
  getMessage()
},[])
  return (
    <div className="flex flex-col h-screen max-w-lg mx-auto bg-gray-100 shadow-xl rounded-lg overflow-hidden">
      <div className="bg-blue-600 text-white p-4 text-lg font-semibold text-center">
        Simple React Chat {params?.slug}
      </div>
      <MessageList messages={messages} currentUser={currentUser} />
      <MessageInput onSendMessage={handleSendMessage} />
    </div>
  );
};

export default Chat;
