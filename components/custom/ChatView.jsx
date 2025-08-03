"use client"
import { MessagesContext } from '@/context/MessagesContext';
import { UserDetailContext } from '@/context/UserDetailContext';
import { api } from '@/convex/_generated/api';
import Colors from '@/data/Colors';
import Lookup from '@/data/Lookup';
import Prompt from '@/data/Prompt';
import axios from 'axios';
import { useConvex, useMutation } from 'convex/react';
import { ArrowRight, Link, Loader2Icon } from 'lucide-react';
import Image from 'next/image';
import { useParams } from 'next/navigation'
import React, { useContext, useEffect, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import { useSidebar } from '../ui/sidebar';
import { toast } from 'sonner';

export const countToken = (inputText) => {
  return inputText.trim().split(/\s+/).filter(word => word).length;
};

function ChatView() {
  const { id } = useParams();
  const convex = useConvex();
  const { userDetail, setUserDetail } = useContext(UserDetailContext);
  const { messages, setMessages } = useContext(MessagesContext);
  const [userInput, setUserInput] = useState();
  const [loading, setLoading] = useState(false);
  const UpdateMessages = useMutation(api.workspace.UpdateMessages);
  const {toggleSidebar}=useSidebar();
  const UpdateTokens=useMutation(api.users.UpdateToken);

  useEffect(() => {
    id && GetWorkspaceData();
  }, [id])
  /**
   * Used to Get Workspace data using Workspace ID
   */
  const GetWorkspaceData = async () => {
  const result = await convex.query(api.workspace.GetWorkspace, {
    workspaceId: id
  });

  const validMessages = Array.isArray(result?.messages) ? result.messages : [];
  setMessages(validMessages);
}


  useEffect(() => {
    if (messages?.length > 0) {
      const role = messages[messages?.length - 1].role;
      if (role == 'user') {
        GetAiResponse()
      }
    }
  }, [messages])

  const GetAiResponse = async () => {
    setLoading(true);
    const PROMPT = JSON.stringify(messages) + Prompt.CHAT_PROMPT;
    const result = await axios.post('/api/ai-chat', {
      prompt: PROMPT
    });
    const aiResp = {
      role: 'ai',
      content: result.data.result
    }
    setMessages(prev => [...prev, aiResp])

    await UpdateMessages({
      messages: Array.isArray(messages) ? [...messages, aiResp] : [aiResp],
      workspaceId: id
    })

    const token = Number(userDetail?.token)-Number(countToken(JSON.stringify(aiResp)));
    setUserDetail(prev=>({
      ...prev,
      token:token
    }))
    //Update Tokens to database
    await UpdateTokens({
      userId:userDetail?._id,
      token:token
    })
    setLoading(false);
  }

  const onGenerate = (input) => {
    if(userDetail?.token<10)
    {
      toast('You dont have enough token!')
      return;
    }
    setMessages(prev => [...prev, {
      role: 'user',
      content: input
    }]);
    setUserInput('')
  }

  return (
    <div className='relative h-[75vh] flex flex-col'>
      <div className='flex-1 scrollbar-hide overflow-y-scroll pl-5'>
        {Array.isArray(messages) && messages.map((msg, index) => (
          <div key={index}
            className='p-3 rounded-lg mb-2 flex gap-2 items-center leading-7'
            style={{
              backgroundColor: Colors.CHAT_BACKGROUND
            }}>
            {msg?.role == 'user' && userDetail?.picture &&
              <Image src={userDetail.picture} alt='userImage'
                width={35} height={35} className='rounded-full' />}
            <div className="flex flex-col">
              <ReactMarkdown>{msg.content}</ReactMarkdown>
            </div>

          </div>
        ))}
        {loading &&
          <div className='p-3 rounded-lg mb-2 flex gap-2 items-center'
            style={{
              backgroundColor: Colors.CHAT_BACKGROUND
            }}>
            <Loader2Icon className='animate-spin' />
            <h2>Generating response....</h2>
          </div>}
      </div>
      {/*Input Section*/}
      <div className='flex gap-2 items-end'>
        {userDetail&&<Image src={userDetail?.picture}
        className='rounded-full cursor-pointer'
        onClick={toggleSidebar}
        alt='user' width={30} height={30}/>}
      <div
        className="relative mt-6 w-full max-w-2xl rounded-2xl border border-[#2c2c2c] p-3 shadow-2xl backdrop-blur-xl transition-all duration-300"
        style={{
          background: "linear-gradient(135deg, rgba(25,25,25,0.8), rgba(15,15,15,0.8))",
          boxShadow: "0 12px 40px rgba(0,0,0,0.45)",
        }}
      >
        <div className="flex gap-3">
          <textarea
            placeholder={Lookup.INPUT_PLACEHOLDER}
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            className="w-full h-20 md:h-24 text-base text-white bg-transparent resize-none outline-none placeholder:text-gray-500 pr-12 px-2 scrollbar-hide"
          />

          {userInput && (
            <ArrowRight onClick={() => onGenerate(userInput)}
              className="text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-md p-2 w-10 h-10 cursor-pointer transition-all duration-200" />
          )}
        </div>

        <div className="absolute bottom-4 left-4">
          <Link className="text-gray-500 hover:text-white w-5 h-5 cursor-pointer transition-opacity duration-200" />
        </div>
      </div>
      </div>
    </div>
  )
}

export default ChatView