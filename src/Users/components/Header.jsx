import React, { useEffect, useState } from 'react'
import { BsInstagram } from "react-icons/bs";
import { BsTwitterX } from "react-icons/bs";
import { BsFacebook } from "react-icons/bs";
import { FaUserAlt } from "react-icons/fa";
import { MdOutlineMenuBook } from "react-icons/md";
import { useContext } from 'react';

import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

import base_url from '../../services/base_url';
import ContextApi from '../../contextApi/ContextApi';
import { profileContext } from '../../contextApi/ContextApi';

function Header() {
  const [menuState, setMenuState] = useState(false)
  const [username, setUsername] = useState("")
  const [dropdownStatus, setDropdownStstus] = useState(false)
  const [profilePicture, setProfilePicture] = useState("")
  const navigate = useNavigate()
  const { profileStatus, setProfileStatus } = useContext(profileContext)

  const signout = () => {
    sessionStorage.clear()
    setUsername("")
    setProfilePicture("")
    toast.error("Logout Successful")
    navigate('/')
  }

  useEffect(() => {
    if (sessionStorage.getItem('uname')) {
      setUsername(sessionStorage.getItem('uname'))
      setProfilePicture(sessionStorage.getItem('dp'))
    }
    else {
      setUsername("")
    }
  }, [profileStatus])
  return (
    <>
      <div className='grid grid-cols-3 p-3'>
        {/* Logo */}
        <div className='flex items-center gap-2'>
          <img src="/headerlogo.png" alt="" style={{ height: "80px", width: "80px" }} className='' />
          <h1 className='text-2xl font-bold md:hidden'>BOOKSTORE</h1>
        </div>
        {/* Titles */}
        <div className='hidden md:flex justify-center items-center'>
          <h1 className='text-3xl font-bold'>BOOKSTORE</h1>
        </div>
        {/* Icons */}
        <div className='hidden md:flex justify-end items-center gap-3 text-xl'>
          <BsInstagram className='text-2xl' />
          <BsTwitterX className='text-2xl' />
          <BsFacebook className='text-2xl' />
          {/* login button */}
          {
            username ?
              <div className='flex relative'>
                <button onClick={() => (setDropdownStstus(!dropdownStatus))} className='px-2 py-1 border-3 rounded-lg flex gap-3 items-center'>
                  <img src={profilePicture ? profilePicture.startsWith("https://lh3.googleusercontent.com/a/ACg8ocIXufSvLUE46Oia28aUiKklAIqnHjhYZImAfJjOVhGScOzitfum=s96-c") ? profilePicture : `${base_url}/uploadImg/${profilePicture}` : "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"} alt="profilelogo"
                    width={'55px'} />
                  {username}
                </button>
                {
                  dropdownStatus &&
                  <ul className='border text-sm absolute right-0 z-10 rounded-md bg-white top-10'>
                    <li className='border-b px-2 py-1'><Link to={'/user-profile'}>profile</Link></li>
                    <li className='px-2 py-1'><button className='text-red-600' onClick={signout}>Sign Out</button></li>
                  </ul>
                }
              </div>
              :
              <>
                <Link to={'/login'}>
                  <button className='flex items-center border border-black rounded px-2 gap-2 hover:bg-black hover:text-white'>
                    <FaUserAlt className='' />
                    Login
                  </button>
                </Link>
              </>
          }
        </div>
      </div>
      <nav className='w-full p-3 bg-gray-800 text-white md:flex justify-center items-center'>
        {/* menubar & login */}
        <div className="flex justify-between md:hidden">
          <button onClick={() => setMenuState(!menuState)}>
            <MdOutlineMenuBook style={{ fontSize: '30px' }} />
          </button>
          {/* login button */}

          {
            username ?
              <div className='flex relative'>
                <button onClick={() => (setDropdownStstus(!dropdownStatus))} className='px-2 py-1 border-3 rounded-lg flex gap-3 items-center'>
                  <img src={profilePicture ? profilePicture.startsWith("https://lh3.googleusercontent.com/a/ACg8ocIXufSvLUE46Oia28aUiKklAIqnHjhYZImAfJjOVhGScOzitfum=s96-c") ? profilePicture : `${base_url}/uploadImg/${profilePicture}` : "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"} alt="profilelogo"
                    width={'55px'} />
                  {username}
                </button>
                {
                  dropdownStatus &&
                  <ul className='border text-sm absolute right-0 z-10 rounded-md bg-white top-10'>
                    <li className='border-b px-2 py-1 text-black'><Link to={'/user-profile'}>profile</Link></li>
                    <li className='px-2 py-1'><button className='text-red-600' onClick={signout}>Sign Out</button></li>
                  </ul>
                }
              </div>
              :
              <Link to={'/login'}>
                <button className='flex items-center border border-white  rounded gap-2 px-2 py-2 hover:bg-black text-white'>
                  <FaUserAlt className='' />
                  Login
                </button>
              </Link>
          }
        </div>
        <ul className={menuState ? 'flex flex-col md:flex-row md:gap-2' : 'md:flex justify-center items-center gap-4 hidden'}>
          <Link to={'/'}>Home</Link>
          <Link to={'/books'}>Books</Link>
          <Link to={'/career'}>Career</Link>
          <Link to={'/contact'}>Contact</Link>
        </ul>
      </nav>
    </>
  )
}

export default Header
