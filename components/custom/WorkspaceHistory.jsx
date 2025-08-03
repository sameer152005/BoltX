"use client"
import { UserDetailContext } from '@/context/UserDetailContext'
import { api } from '@/convex/_generated/api';
import { useConvex } from 'convex/react';
import React, { useContext, useEffect, useState } from 'react'
import { useSidebar } from '../ui/sidebar';
import Link from 'next/link';

function WorkspaceHistory() {
    const {userDetail,setUserDetail}=useContext(UserDetailContext);
    const convex=useConvex();
    const [workspaceList , setWorkspaceList]=useState();
    const {toggleSidebar}=useSidebar();

    useEffect(() => {
  if (userDetail && userDetail._id) {
    GetAllWorkspace();
  }
}, [userDetail]);


    const GetAllWorkspace = async () => {
  if (!userDetail?._id) {
    console.warn("userDetail._id is missing");
    return;
  }

  try {
    const result = await convex.query(api.workspace.GetAllWorkspace, {
      userId: userDetail._id,
    });
    setWorkspaceList(result);
  } catch (error) {
    console.error("Failed to fetch workspace list:", error);
  }
};

  return (
    <div>
        <h2 className='font-medium text-lg'>Your Chats</h2>
        <div>
            {workspaceList&&workspaceList?.map((workspace,index)=>(
                <Link href={'/workspace/'+workspace?._id} key={index}>
                <h2 onClick={toggleSidebar} className='text-sm text-gray-400 mt-2 font-light hover:text-white cursor-pointer'>
                    {workspace?.messages[0].content}
                </h2>
                </Link>
            ))}
        </div>
    </div>
  )
}

export default WorkspaceHistory