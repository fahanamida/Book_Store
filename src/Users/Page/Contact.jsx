import React from "react";
import { FaLocationDot, FaPhone } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { BsFillSendFill } from "react-icons/bs";

import Header from "../components/Header";
import Footer from "../../components/Footer";

function Contact() {
  return (
    <>
      <Header />

      <div className="min-h-screen bg-black text-white px-5 md:px-40 py-10">

        {/* Title */}
        <h1 className="text-4xl text-center text-yellow-400 font-bold">
          Contact
        </h1>

        <p className="text-gray-300 text-justify my-6 leading-7">
          We’re always here to help you with any questions or support.
          Feel free to reach out and we’ll respond as soon as possible.
        </p>

        {/* Contact Info */}
        <div className="flex flex-col md:flex-row justify-around gap-6 mb-10">

          <div className="flex items-center gap-3 bg-[#111111] p-4 rounded-xl">
            <FaLocationDot className="text-yellow-400 text-2xl" />
            <span className="text-gray-300">
              123 Main Street, Apt 52 <br />
              Mumbai, CA 95142
            </span>
          </div>

          <div className="flex items-center gap-3 bg-[#111111] p-4 rounded-xl">
            <FaPhone className="text-yellow-400 text-2xl" />
            <span className="text-gray-300">9584621450</span>
          </div>

          <div className="flex items-center gap-3 bg-[#111111] p-4 rounded-xl">
            <MdEmail className="text-yellow-400 text-2xl" />
            <span className="text-gray-300">Bookstore@gmail.com</span>
          </div>

        </div>

        {/* Form + Map */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Form */}
          <div className="bg-[#111111] p-6 rounded-xl">

            <h1 className="text-center text-yellow-400 text-xl font-semibold mb-4">
              Send Message
            </h1>

            <input
              type="text"
              placeholder="Name"
              className="w-full mb-3 p-3 bg-black text-white placeholder-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />

            <input
              type="text"
              placeholder="Email"
              className="w-full mb-3 p-3 bg-black text-white placeholder-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />

            <textarea
              rows="6"
              placeholder="Message"
              className="w-full mb-4 p-3 bg-black text-white placeholder-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
            ></textarea>

            <button className="w-full bg-yellow-500 text-black font-bold py-3 rounded-lg flex justify-center items-center gap-2 hover:bg-yellow-400 transition-all">
              Send <BsFillSendFill />
            </button>

          </div>

          {/* Map */}
          <div className="rounded-xl overflow-hidden">

            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3913.0329716078363!2d75.78374199999999!3d11.258984799999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba65900d568d853%3A0x86dc9f15ee869de3!2sLuminar%20Technolab%20-%20Software%20Training%20Institute%20in%20Calicut!5e0!3m2!1sen!2sin!4v1771478148718!5m2!1sen!2sin"
              className="w-full h-[450px]"
              loading="lazy"
              title="map"
            ></iframe>

          </div>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default Contact;