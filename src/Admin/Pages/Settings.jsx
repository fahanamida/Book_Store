import React, { useState, useEffect, useContext } from "react";
import AdminHeader from "../components/AdminHeader";
import AdminSidebar from "../components/AdminSidebar";
import Footer from "../../components/Footer";
import { RiImageEditLine } from "react-icons/ri";
import base_url from "../../services/base_url";
import { getAdminProfileApi, AdminprofileUpdateApi } from "../../services/allApi";
import { toast } from "react-toastify";
import { adminProfileContext } from "../../contextApi/ContextApi";

function Settings() {
  const [profileData, setProfileData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "",
    profilePic: ""
  });

  const [preview, setPreview] = useState("");
  const { setAdminProfileStatus } = useContext(adminProfileContext);

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      getAdminProfileData();
    }
  }, []);

  const getAdminProfileData = async () => {
    const response = await getAdminProfileApi();
    if (response.status === 200) {
      const admin = response.data;
      setProfileData({
        username: admin?.username,
        email: admin?.email,
        password: admin?.password,
        confirmPassword: admin?.password,
        role: admin?.role,
        profilePic: admin?.profile
      });
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    setPreview(URL.createObjectURL(file));
    setProfileData({ ...profileData, profile: file });
  };

  const handleProfileEdit = async () => {
    const { username, email, password, confirmPassword, role } = profileData;

    if (!username || !email || !password || !confirmPassword || !role) {
      return toast.warning("Enter valid details");
    }

    if (password !== confirmPassword) {
      return toast.error("Passwords do not match");
    }

    const formData = new FormData();

    if (preview) {
      Object.keys(profileData).forEach((key) => {
        formData.append(key, profileData[key]);
      });
    }

    const response = await AdminprofileUpdateApi(preview ? formData : profileData);

    if (response.status === 200) {
      toast.success("Profile updated successfully");

      const updated = response.data;
      sessionStorage.setItem("dp", updated?.profile);
      sessionStorage.setItem("uname", updated?.username);

      setAdminProfileStatus(updated);
      getAdminProfileData();
    } else {
      toast.error("Update failed");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white">

      <AdminHeader />

      <div className="grid grid-cols-1 md:grid-cols-4 min-h-screen">

        {/* Sidebar */}
        <div className="md:col-span-1 bg-black/40 border-r border-yellow-600">
          <AdminSidebar />
        </div>

        {/* Content */}
        <div className="md:col-span-3 p-6">

          <h1 className="text-3xl font-bold text-center text-yellow-500 mb-6">
            Admin Settings
          </h1>

          <div className="grid md:grid-cols-2 gap-6">

            {/* LEFT TEXT */}
            <div className="bg-black/40 p-5 rounded-xl border border-yellow-700">
              <p className="text-gray-300">
                As a Bookstore Admin, I am responsible for managing daily bookstore operations, including inventory handling, book listings, 
                order processing, and customer support. I ensure that all books are properly updated in the system, sales records are maintained 
                accurately, and the store runs smoothly without delays. I also coordinate with vendors and team members to keep stock availability 
                consistent and improve overall efficiency.
              </p>

              <p className="mt-4 text-gray-400">
                As a Bookstore Admin, I manage the overall operations of the bookstore including adding and updating books, handling inventory, 
                processing customer orders, and ensuring smooth day-to-day workflow. I take care of stock management by coordinating with suppliers,
                 monitoring availability, and maintaining accurate records of sales and purchases. Along with operational tasks, I also support 
                 customer service by responding to queries and ensuring a good buying experience. I am focused on maintaining an organized and 
                 efficient system that keeps the bookstore updated, reliable, and user-friendly for both customers and staff.
              </p>
            </div>

            {/* RIGHT FORM */}
            <div className="bg-black/40 p-5 rounded-xl border border-yellow-700">

              {/* IMAGE */}
              <label htmlFor="profile_pic" className="flex justify-center cursor-pointer relative">
                <input
                  type="file"
                  id="profile_pic"
                  className="hidden"
                  onChange={handleImageUpload}
                />

                <img
                  src={
                    preview
                      ? preview
                      : profileData.profilePic
                        ? `${base_url}/uploadImg/${profileData.profilePic}`
                        : "https://i.guim.co.uk/img/media/default.jpg"
                  }
                  className="w-28 h-28 rounded-full object-cover border-4 border-yellow-500"
                  alt="profile"
                />

                <RiImageEditLine className="absolute bottom-2 right-28 text-black bg-yellow-400 rounded-full p-1" size={28} />
              </label>

              {/* INPUTS */}
              <input
                className="w-full mt-5 p-2 bg-gray-900 border border-yellow-700 rounded text-white"
                placeholder="Username"
                value={profileData.username}
                onChange={(e) => setProfileData({ ...profileData, username: e.target.value })}
              />

              <input
                className="w-full mt-3 p-2 bg-gray-900 border border-yellow-700 rounded text-white"
                placeholder="Password"
                type="password"
                value={profileData.password}
                onChange={(e) => setProfileData({ ...profileData, password: e.target.value })}
              />

              <input
                className="w-full mt-3 p-2 bg-gray-900 border border-yellow-700 rounded text-white"
                placeholder="Confirm Password"
                type="password"
                value={profileData.confirmPassword}
                onChange={(e) => setProfileData({ ...profileData, confirmPassword: e.target.value })}
              />

              {/* BUTTONS */}
              <div className="flex gap-3 mt-5">
                <button className="w-1/2 bg-red-600 hover:bg-red-800 p-2 rounded">
                  Reset
                </button>

                <button
                  onClick={handleProfileEdit}
                  className="w-1/2 bg-yellow-500 hover:bg-yellow-600 text-black font-bold p-2 rounded"
                >
                  Update
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Settings;