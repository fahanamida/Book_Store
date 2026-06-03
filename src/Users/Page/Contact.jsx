import React from 'react';
import { FaLocationDot } from "react-icons/fa6";
import { FaPhone } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { BsFillSendFill } from "react-icons/bs";

import Header from '../components/Header';
import Footer from '../../components/Footer';

function Contact() {
  return (
    <>
    <Header/>
    <div className='min-h-[60vh] px-5 py-10 md:px-40'>
      <h1 className="text-5xl text-center">Contact</h1>
      <p className="text-justify my-5">
        We’re always here to help you with any questions, feedback, or support you may need. Whether you’re looking 
        for more information about our services or facing any issues, feel free to reach out to us through the contact 
        form below. Our team will get back to you as soon as possible to ensure your experience with us is smooth and hassle-free. 
        Your satisfaction is our top priority, and we look forward to hearing from you.
      </p>
      <div className="flex flex-col justify-center md:flex-row md:justify-around gap-5">
        {/* Adress */}
        <div className='flex items-center gap-2'>
          <span className="p-4 bg-gray-300 inline-block rounded-full">
              <FaLocationDot className='text-2xl text-black' />
          </span>
          <span>
            123 Main Street,Apt 52 <br/>
            Mumbai , CA 95142
          </span>
        </div>
        {/* Phone */}
        <div className='flex items-center gap-2'>
          <span className="p-4 bg-gray-300 inline-block rounded-full">
              <FaPhone className='text-2xl text-black' />
          </span>
          <span>
            9584621450
          </span>
        </div>
        {/* Email Id */}
        <div className='flex items-center gap-2'>
          <span className="p-4 bg-gray-300 inline-block rounded-full">
              <MdEmail className='text-2xl text-black' />
          </span>
          <span>
            Bookstore@gmail.com
          </span>
        </div>
      </div>
      <div className='grid grid-cols-1 md:grid-cols-2 mt-10 gap-4'>
        <div className='p-4 bg-gray-300'>
          <h1 className="text-center text-xl">Send Me Message</h1>
          <input type='text' className='w-full mt-4  bg-white rounded-sm py-2 px-2' placeholder='Name'/>
          <input type='text' className='w-full mt-4 bg-white rounded-sm py-2 px-2' placeholder='Email Id'/>
          <textarea name='' id='' className='w-full my-5 bg-white rounded-sm py-2 px-2' rows={'6'} placeholder='Message'/>
          <button className='bg-black text-2xl text-white py-4 w-full flex justify-center items-center gap-3'> Send <BsFillSendFill className='text-2xl' /> </button>
        </div>
        <div>
          <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3913.0329716078363!2d75.78374199999999!3d11.258984799999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba65900d568d853%3A0x86dc9f15ee869de3!2sLuminar%20Technolab%20-%20Software%20Training%20Institute%20in%20Calicut!5e0!3m2!1sen!2sin!4v1771478148718!5m2!1sen!2sin" 
          width="100%" style={{minHeight:'450px'}} allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
        </div>
      </div>
    </div>
    <Footer/>
    </>
  )
}

export default Contact
