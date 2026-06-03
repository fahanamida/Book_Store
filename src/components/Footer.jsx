import React from "react";
import { FaArrowRight } from "react-icons/fa";
import { BsInstagram, BsTwitterX, BsFacebook, BsLinkedin } from "react-icons/bs";
import { FaHeart } from "react-icons/fa6";

function Footer() {
  return (
    <>
      <div className="grid md:grid-cols-3 gap-10 bg-black text-white p-10">

        {/* ABOUT */}
        <div>
          <h4 className="text-xl font-bold text-yellow-400 mb-4">
            ABOUT US
          </h4>

          <p className="text-gray-400 text-sm leading-7 text-justify">
            Book Store is an online platform designed to make book browsing
            and purchasing simple and convenient for readers. We provide a
            fast, secure, and user-friendly experience for book lovers.
          </p>
        </div>

        {/* NEWSLETTER */}
        <div>
          <h4 className="text-xl font-bold text-yellow-400 mb-4">
            NEWSLETTER
          </h4>

          <p className="text-gray-400 text-sm mb-5">
            Stay updated with our latest trends
          </p>

          <div className="flex">

            <input
              type="email"
              placeholder="Email Address"
              className="flex-1 p-3 bg-[#111] text-white placeholder-gray-500 outline-none"
            />

            <button className="bg-yellow-500 hover:bg-yellow-400 text-black px-4 transition">
              <FaArrowRight />
            </button>

          </div>
        </div>

        {/* SOCIAL */}
        <div>
          <h4 className="text-xl font-bold text-yellow-400 mb-4">
            FOLLOW US
          </h4>

          <div className="flex gap-6 text-2xl">

            <BsInstagram className="hover:text-yellow-400 cursor-pointer transition" />
            <BsTwitterX className="hover:text-yellow-400 cursor-pointer transition" />
            <BsFacebook className="hover:text-yellow-400 cursor-pointer transition" />
            <BsLinkedin className="hover:text-yellow-400 cursor-pointer transition" />

          </div>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="bg-black py-5 text-center text-gray-400 text-sm">

        Copyright © 2026 All Rights Reserved | Created & Published By

        <FaHeart className="inline text-yellow-400 mx-1" />

      </div>
    </>
  );
}

export default Footer;