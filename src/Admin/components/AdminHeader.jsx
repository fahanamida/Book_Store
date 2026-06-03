import React from 'react'
import { IoPower } from "react-icons/io5"
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

function AdminHeader() {

  const navigate = useNavigate()

  const adminLogout = () => {
    sessionStorage.clear()
    navigate('/')
    toast.success("Logout Successfully")
  }

  return (
    <>
      {/* HEADER */}
      <div className='w-full p-5 flex justify-between items-center bg-[#14141a] border-b border-[#d4af37]'>

        {/* LOGO */}
        <div className='flex items-center gap-2'>
          <img src="/headerlogo.png" alt="" className='w-[50px]' />
          <span className='text-xl text-[#d4af37] font-semibold'>
            Book Store Admin
          </span>
        </div>

        {/* LOGOUT */}
        <button
          onClick={adminLogout}
          className='flex items-center gap-2 px-4 py-2 rounded-lg border border-[#d4af37] text-[#d4af37] hover:bg-[#d4af37] hover:text-black transition'
        >
          <IoPower />
          Logout
        </button>

      </div>

      {/* MARQUEE */}
      <div className='bg-[#0b0b0f] text-[#d4af37] p-2 border-b border-[#2a2a2a]'>
        <marquee>
          Welcome, Admin! You're all set to manage and monitor the system. Let's get to work!
        </marquee>
      </div>
    </>
  )
}

export default AdminHeader