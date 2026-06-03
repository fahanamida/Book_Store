import React, { useState, useEffect, useContext } from 'react'
import { Link, useLocation } from 'react-router-dom'

import { IoMdHome } from "react-icons/io"
import { FaBook } from "react-icons/fa"
import { IoBagAdd } from "react-icons/io5"
import { IoSettingsSharp } from "react-icons/io5"
import { GiHamburgerMenu } from "react-icons/gi"

import base_url from '../../services/base_url'
import { adminProfileContext } from '../../contextApi/ContextApi'

function AdminSidebar() {

  const location = useLocation()
  const [collapse, setCollapse] = useState(false)

  const { adminProfileStatus } = useContext(adminProfileContext)

  const [username, setUsername] = useState("")
  const [profilelogo, setProfileLogo] = useState("")

  useEffect(() => {
    if (sessionStorage.getItem("uname")) {
      setUsername(sessionStorage.getItem("uname"))
      setProfileLogo(sessionStorage.getItem("dp"))
    } else {
      setUsername("")
    }
  }, [adminProfileStatus])

  const isActive = (path) => location.pathname === path

  return (
    <div className="bg-[#0b0b0f] border-r border-[#2a2a2a] min-h-screen flex flex-col items-center py-8 text-white">

      {/* PROFILE */}
      <img
        src={
          profilelogo
            ? profilelogo.startsWith("https://lh3.googleusercontent.com")
              ? profilelogo
              : `${base_url}/uploadImg/${profilelogo}`
            : "https://images.rawpixel.com/image_png_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIzLTAxL3JtNjA5LXNvbGlkaWNvbi13LTAwMi1wLnBuZw.png"
        }
        className='w-24 h-24 rounded-full border-2 border-[#d4af37]'
        alt="admin"
      />

      {/* USERNAME + MENU */}
      <h1 className="my-3 font-semibold flex items-center gap-3 text-[#d4af37] text-xl">
        {username}
        <button onClick={() => setCollapse(!collapse)} className="text-white">
          <GiHamburgerMenu />
        </button>
      </h1>

      {/* MENU */}
      {!collapse && (
        <div className="w-full px-4">

          {/* HOME */}
          <Link to="/admin-dashboard">
            <div className={`flex items-center gap-2 p-3 my-2 rounded-lg transition
              ${isActive('/admin-dashboard')
                ? 'bg-[#14141a] border border-[#d4af37] text-[#d4af37]'
                : 'text-gray-300 hover:text-[#d4af37] hover:bg-[#14141a]'
              }`}>
              <IoMdHome />
              Home
            </div>
          </Link>

          {/* BOOKS */}
          <Link to="/admin-books">
            <div className={`flex items-center gap-2 p-3 my-2 rounded-lg transition
              ${isActive('/admin-books')
                ? 'bg-[#14141a] border border-[#d4af37] text-[#d4af37]'
                : 'text-gray-300 hover:text-[#d4af37] hover:bg-[#14141a]'
              }`}>
              <FaBook />
              Resources
            </div>
          </Link>

          {/* CAREERS */}
          <Link to="/admin-career">
            <div className={`flex items-center gap-2 p-3 my-2 rounded-lg transition
              ${isActive('/admin-career')
                ? 'bg-[#14141a] border border-[#d4af37] text-[#d4af37]'
                : 'text-gray-300 hover:text-[#d4af37] hover:bg-[#14141a]'
              }`}>
              <IoBagAdd />
              Careers
            </div>
          </Link>

          {/* SETTINGS */}
          <Link to="/admin-settings">
            <div className={`flex items-center gap-2 p-3 my-2 rounded-lg transition
              ${isActive('/admin-settings')
                ? 'bg-[#14141a] border border-[#d4af37] text-[#d4af37]'
                : 'text-gray-300 hover:text-[#d4af37] hover:bg-[#14141a]'
              }`}>
              <IoSettingsSharp />
              Settings
            </div>
          </Link>

        </div>
      )}

    </div>
  )
}

export default AdminSidebar