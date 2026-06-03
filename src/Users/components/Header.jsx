import React, { useEffect, useState, useContext } from "react";
import { BsInstagram, BsTwitterX, BsFacebook } from "react-icons/bs";
import { FaUserAlt } from "react-icons/fa";
import { MdOutlineMenuBook } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import base_url from "../../services/base_url";
import { profileContext } from "../../contextApi/ContextApi";

function Header() {
  const [menuState, setMenuState] = useState(false);
  const [username, setUsername] = useState("");
  const [dropdownStatus, setDropdownStstus] = useState(false);
  const [profilePicture, setProfilePicture] = useState("");

  const navigate = useNavigate();
  const { profileStatus } = useContext(profileContext);

  const signout = () => {
    sessionStorage.clear();
    setUsername("");
    setProfilePicture("");
    toast.success("Logout Successful");
    navigate("/");
  };

  useEffect(() => {
    if (sessionStorage.getItem("uname")) {
      setUsername(sessionStorage.getItem("uname"));
      setProfilePicture(sessionStorage.getItem("dp"));
    } else {
      setUsername("");
      setProfilePicture("");
    }
  }, [profileStatus]);

  return (
    <>
      {/* TOP HEADER */}
      <div className="grid grid-cols-3 p-3 bg-black text-white">

        {/* LOGO */}
        <div className="flex items-center gap-2">
          <img
            src="/headerlogo.png"
            alt="logo"
            className="h-20 w-20"
          />
          <h1 className="text-2xl font-bold text-yellow-400 md:hidden">
            BOOKSTORE
          </h1>
        </div>

        {/* TITLE */}
        <div className="hidden md:flex justify-center items-center">
          <h1 className="text-3xl font-bold text-yellow-400 tracking-wide">
            BOOKSTORE
          </h1>
        </div>

        {/* SOCIAL + LOGIN */}
        <div className="hidden md:flex justify-end items-center gap-5">

          <BsInstagram className="text-yellow-400 text-2xl hover:text-yellow-300 cursor-pointer" />
          <BsTwitterX className="text-yellow-400 text-2xl hover:text-yellow-300 cursor-pointer" />
          <BsFacebook className="text-yellow-400 text-2xl hover:text-yellow-300 cursor-pointer" />

          {username ? (
            <div className="relative">

              <button
                onClick={() => setDropdownStstus(!dropdownStatus)}
                className="flex items-center gap-3 px-3 py-2 rounded-lg bg-[#111] text-yellow-400 hover:bg-yellow-500 hover:text-black transition"
              >
                <img
                  src={
                    profilePicture
                      ? profilePicture.startsWith("https://")
                        ? profilePicture
                        : `${base_url}/uploadImg/${profilePicture}`
                      : "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                  }
                  alt="profile"
                  width="40px"
                  className="rounded-full"
                />
                {username}
              </button>

              {dropdownStatus && (
                <ul className="absolute right-0 top-12 bg-black text-white rounded-md overflow-hidden min-w-[150px] z-20">

                  <li className="px-4 py-2 hover:bg-yellow-500 hover:text-black">
                    <Link to="/user-profile">Profile</Link>
                  </li>

                  <li className="px-4 py-2 hover:bg-red-600">
                    <button onClick={signout} className="text-red-400 hover:text-white">
                      Sign Out
                    </button>
                  </li>

                </ul>
              )}

            </div>
          ) : (
            <Link to="/login">
              <button className="flex items-center gap-2 px-3 py-2 text-yellow-400 border border-yellow-400 rounded-lg hover:bg-yellow-500 hover:text-black transition">
                <FaUserAlt />
                Login
              </button>
            </Link>
          )}
        </div>
      </div>

      {/* NAVBAR */}
      <nav className="w-full p-4 bg-[#111] text-white flex items-center justify-center">

        {/* MOBILE */}
        <div className="flex justify-between items-center w-full md:hidden">

          <button onClick={() => setMenuState(!menuState)}>
            <MdOutlineMenuBook className="text-yellow-400 text-3xl" />
          </button>

          {username ? (
            <div className="relative">

              <button
                onClick={() => setDropdownStstus(!dropdownStatus)}
                className="flex items-center gap-2 text-yellow-400"
              >
                <img
                  src={
                    profilePicture
                      ? profilePicture.startsWith("https://")
                        ? profilePicture
                        : `${base_url}/uploadImg/${profilePicture}`
                      : "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                  }
                  width="35px"
                  className="rounded-full"
                />
                {username}
              </button>

              {dropdownStatus && (
                <ul className="absolute right-0 top-12 bg-black text-white rounded-md min-w-[140px] z-20">

                  <li className="px-4 py-2 hover:bg-yellow-500 hover:text-black">
                    <Link to="/user-profile">Profile</Link>
                  </li>

                  <li className="px-4 py-2 hover:bg-red-600">
                    <button onClick={signout} className="text-red-400 hover:text-white">
                      Sign Out
                    </button>
                  </li>

                </ul>
              )}

            </div>
          ) : (
            <Link to="/login">
              <button className="flex items-center gap-2 text-yellow-400">
                <FaUserAlt />
                Login
              </button>
            </Link>
          )}
        </div>

        {/* MOBILE MENU */}
        <ul className={menuState ? "flex flex-col gap-4 mt-4 md:hidden" : "hidden"}>
          <Link to="/">Home</Link>
          <Link to="/books">Books</Link>
          <Link to="/career">Career</Link>
          <Link to="/contact">Contact</Link>
        </ul>

        {/* DESKTOP MENU */}
        <ul className="hidden md:flex gap-8">

          <Link className="hover:text-yellow-400" to="/">Home</Link>
          <Link className="hover:text-yellow-400" to="/books">Books</Link>
          <Link className="hover:text-yellow-400" to="/career">Career</Link>
          <Link className="hover:text-yellow-400" to="/contact">Contact</Link>

        </ul>

      </nav>
    </>
  );
}

export default Header;