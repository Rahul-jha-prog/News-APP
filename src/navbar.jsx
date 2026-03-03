import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

import { IoMdClose, IoIosSettings } from "react-icons/io";
import { MdHome } from "react-icons/md";
import { TbLogin2 } from "react-icons/tb";
import { FcAbout } from "react-icons/fc";
import { CgProfile } from "react-icons/cg";

import sidebar from "./assets/sidebar.png";
import news_logo from "./assets/news_logo.jpg";

const Navbar = () => {

  const [active, setActive] = useState(false);

  return (
    <>
      <div className='bg-gray-100'>
        
  
        <div className={`main-sidebar z-50 w-48 md:w-64 h-screen fixed top-0 left-0 bg-[#F5E7C6] transition-transform duration-300 ease-in-out ${active ? 'translate-x-0' : '-translate-x-full'}`}>
          <button>
            <IoMdClose className='absolute top-4 right-4 text-2xl cursor-pointer' onClick={() => setActive(false)} />
          </button>
          
          <div className='imp-container flex flex-col gap-6 mt-16 ml-6'>
            <NavLink to='/' className='flex items-center gap-2 text-lg font-medium text-gray-700 hover:text-gray-900' onClick={()=>setActive(false)}><MdHome />Home</NavLink>
            <NavLink to='/about' className='flex items-center gap-2 text-lg font-medium text-gray-700 hover:text-gray-900' onClick={()=>setActive(false)}><FcAbout />About</NavLink>
            <NavLink to='/login' className='flex items-center gap-2 text-lg font-medium text-gray-700 hover:text-gray-900' onClick={()=>setActive(false)}><TbLogin2 />Login</NavLink>
          </div>
    
          <div className='flex font-bold items-center gap-2 settings-container absolute bottom-6 left-6 hover:cursor-pointer text-gray-700 hover:text-gray-900' onClick={()=>{
            window.alert('adding soon')
            setActive(false)
          }}>
            <IoIosSettings className='text-2xl text-gray-700 hover:text-gray-900 cursor-pointer' />Settings
          </div>
        </div>


        <main>
          <header className='fixed top-0 left-0 w-full z-40 flex h-20 items-center justify-between bg-[#EAEFEF] px-4 shadow-md'>
            
            <div className="sidebar-btn">
              
              <button onClick={() => setActive(true)} className="flex items-center">
                <img src={sidebar} alt='sidebar' className='h-6 w-6 hover:cursor-pointer' />
              </button>
            </div>
            
            <div className='news-container'>
              <img src={news_logo} alt='news-logo' className='h-12 w-12 rounded-full hover:shadow-lg transition-shadow' />
            </div>
            

            <div className="profile-icon h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center hover:shadow-lg cursor-pointer transition-shadow">
              <CgProfile className='text-2xl text-gray-700' />
            </div>

          </header>

        
          <div className="h-20 w-full bg-transparent"></div>
          
        </main>
        
      </div>
    </>
  );
}

export default Navbar;