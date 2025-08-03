import { HelpCircle, LogOut, Settings, Wallet } from 'lucide-react';
import React, { useContext } from 'react';
import { Button } from '../ui/button';
import { useRouter } from 'next/navigation';
import { UserDetailContext } from '@/context/UserDetailContext';

function SideBarFooter() {
  const router = useRouter();
  const { setUserDetail } = useContext(UserDetailContext);

  const options = [
    {
      name: 'Settings',
      icon: Settings
    },
    {
      name: 'Help Center',
      icon: HelpCircle
    },
    {
      name: 'My Subscription',
      icon: Wallet,
      path: '/pricing'
    },
    {
      name: 'Sign Out',
      icon: LogOut,
      action: 'signout'  
    }
  ];

  const onOptionClick = (option) => {
  if (option.action === 'signout') {
    // Clear user from localStorage and context
    localStorage.removeItem('user');
    setUserDetail(null);

    // Slight delay ensures context/state is cleared before navigation
    setTimeout(() => {
      router.replace('/');
    }, 50);
  } else if (option.path) {
    router.push(option.path);
  } else {
    console.warn('No path or action defined for:', option);
  }
};


  return (
    <div className='p-2 mb-10'>
      {options.map((option, index) => (
        <Button
          variant="ghost"
          onClick={() => onOptionClick(option)}
          className='w-full flex justify-start my-3 gap-2'
          key={index}
        >
          <option.icon className="h-4 w-4" />
          {option.name}
        </Button>
      ))}
    </div>
  );
}

export default SideBarFooter;
