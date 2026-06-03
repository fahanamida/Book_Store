import React from 'react'

import { FaArrowRight } from "react-icons/fa";
import { BsInstagram } from "react-icons/bs";
import { BsTwitterX } from "react-icons/bs";
import { BsFacebook } from "react-icons/bs";
import { BsLinkedin } from "react-icons/bs";
import { FaHeart } from "react-icons/fa6";

function Footer() {
  return (
    <>
      <div className='grid md:grid-cols-3 gap-6 bg-gray-800 text-white p-6'>
        <div>
          <h4 className='font-bold text-lg'>ABOUT US</h4>
          <p className="text-justify mt-4 text-sm">
            Book Store is an online platform designed to make book browsing and purchasing simple and
            convenient for readers. Our application allows users to explore a wide range of books across different categories, search
            for their favorite titles, and manage their accounts. Built with modern web technologies, we aim to provide a fast, secure,
            and user-friendly experience for every book lover.
          </p>
        </div>
        <div>
          <h4 className='font-bold text-lg'>NEWS LETTER</h4>
          <p className='my-5 text-sm'>Stay updated with our latest trends</p>
          <div className="flex">
            <input type="text" placeholder='Email Id' className='p-2 placeholder-gray-400 bg-white' />
              <button className='bg-yellow-400 py-3 px-2'>
                <FaArrowRight/>
              </button>
          </div>
        </div>
        <div>
          <h4 className='font-bold text-lg mb-4'>FOLLOW US</h4>
          <div className='flex gap-4 text-xl'>
            <BsInstagram />
            <BsTwitterX />
            <BsFacebook />
            <BsLinkedin />
          </div>
        </div>
      </div>
      <div className='bg-gray-900 p-2 text-center text-white text-xs'>
        Cpoy right &copy; 2026 Allright Reserved | Created Published By <FaHeart  className='inline text-yellow-300'/>
      </div>
    </>
  )
}

export default Footer
