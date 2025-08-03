'use client';

import Image from 'next/image';
import React, { useContext, useState } from 'react';
import { Button } from '../ui/button';
import Colors from '@/data/Colors';
import { UserDetailContext } from '@/context/UserDetailContext';
import Link from 'next/link';
import { Upload, Rocket } from 'lucide-react';
import { usePathname } from 'next/navigation';
import SignInDialog from './SignInDialog'; 
import { useSidebar } from '../ui/sidebar';
import { ActionContext } from '@/context/ActionContext';

function Header() {
  const { userDetail } = useContext(UserDetailContext);
  const pathname = usePathname();
  const {action,setAction}=useContext(ActionContext);
  const isLoggedIn = !!userDetail?.email;
  const { toggleSidebar } = useSidebar();
  const [openDialog, setOpenDialog] = useState(false); 

  const onActionBtn=(action)=>{
    setAction({
      actionType:action,
      timeStamp:Date.now()
    })
  }

  const showActionButtons = pathname?.startsWith('/workspace') && isLoggedIn;

  const handleAvatarClick = () => {
    toggleSidebar();
  };

  return (
    <div className='p-4 flex justify-between items-center border-b'>
      {/* Logo */}
      <Link href='/'>
        <Image
          className='w-20 h-20 cursor-pointer'
          src='/logo.png'
          alt='Logo'
          width={40}
          height={40}
        />
      </Link>

      {/* Action Buttons */}
      {showActionButtons ? (
        <div className='flex gap-4'>
          <Button variant='ghost' 
          onClick={()=>onActionBtn('export')}
          className='cursor-pointer'>
            <Upload className='w-4 h-4 mr-1' />
            Export
          </Button>
          <Button
            className='text-white cursor-pointer'
            style={{ backgroundColor: Colors.BLUE }}
            onClick={()=>onActionBtn('deploy')}
          >
            <Rocket className='w-4 h-4 mr-1' />
            Deploy
          </Button>
        </div>
      ) : (
        <div />
      )}

      {/* Right Side: Avatar or Auth Buttons */}
      <div className='flex items-center gap-4'>
        {isLoggedIn && userDetail?.picture ? (
          <Image
            src={userDetail.picture || '/default-avatar.png'}
            onClick={handleAvatarClick}
            alt='User'
            width={30}
            height={30}
            className='rounded-full cursor-pointer'
          />
        ) : (
          <>
            <Button variant='ghost' className='cursor-pointer' onClick={() => setOpenDialog(true)}>
              Sign In
            </Button>
            <Button
              className='text-white cursor-pointer'
              style={{ backgroundColor: Colors.BLUE }}
              onClick={() => setOpenDialog(true)}
            >
              Get Started
            </Button>
          </>
        )}
      </div>

      <SignInDialog openDialog={openDialog} closeDialog={(v) => setOpenDialog(v)} />
    </div>
  );
}

export default Header;
