import React, { useState, useEffect, useContext } from 'react'
import { toast } from 'react-toastify'

import { FaPen } from "react-icons/fa"
import { IoClose } from "react-icons/io5"

import { getProfileApi, profileUpdateApi } from '../../services/allApi'
import { profileContext } from '../../contextApi/ContextApi'
import base_url from '../../services/base_url'

function Edit() {

  const [modalStatus, setModalStatus] = useState(false)

  const [profileData, setProfileData] = useState({
    username: "",
    password: "",
    cpassword: "",
    profile: "",
    bio: "",
    role: ""
  })

  const [preview, setPreview] = useState("")

  const { setProfileStatus } = useContext(profileContext)

  useEffect(() => {
    if (sessionStorage.getItem('token') && modalStatus) {
      getProfiledata()
    }
  }, [modalStatus])

  const getProfiledata = async () => {
    const response = await getProfileApi()
    if (response.status === 200) {
      const user = response.data
      setProfileData({
        username: user?.username,
        password: user?.password,
        cpassword: user?.password,
        profile: user?.profile,
        bio: user?.bio,
        role: user?.role
      })
    }
  }

  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    setPreview(URL.createObjectURL(file))
    setProfileData({ ...profileData, profile: file })
  }

  const handleSubmit = async () => {

    const { username, password, cpassword, bio } = profileData

    if (!username || !password || !cpassword || !bio) {
      toast.warning("Enter valid Inputs")
      return
    }

    if (password !== cpassword) {
      toast.error("Passwords mismatched")
      return
    }

    const formData = new FormData()

    for (let key in profileData) {
      formData.append(key, profileData[key])
    }

    const response = await profileUpdateApi(formData)

    if (response.status === 200) {
      toast.success("Profile Updated Successfully!")

      const user = response.data
      sessionStorage.setItem('uname', user?.username)
      sessionStorage.setItem('bio', user?.bio)
      sessionStorage.setItem('dp', user?.profile)

      setProfileStatus(user)
      setModalStatus(false)
    } else {
      toast.error("Something went wrong")
    }
  }

  return (
    <>
      {/* BUTTON */}
      <button
        className='text-[#d4af37] border border-[#d4af37] px-3 py-2 flex items-center gap-1 rounded-sm hover:bg-[#d4af37] hover:text-black'
        onClick={() => setModalStatus(true)}
      >
        Edit <FaPen />
      </button>

      {/* MODAL */}
      {modalStatus && (
        <div className="fixed inset-0 z-50 bg-black/70 flex justify-start">

          {/* LEFT PANEL MODAL */}
          <div className="w-[400px] h-full bg-[#14141a] border-r border-[#d4af37] flex flex-col">

            {/* HEADER */}
            <div className="flex justify-between items-center p-4 border-b border-[#2a2a2a]">
              <h1 className="text-xl text-[#d4af37] font-semibold">
                Edit Profile
              </h1>

              <button onClick={() => setModalStatus(false)} className="text-white">
                <IoClose />
              </button>
            </div>

            {/* BODY */}
            <div className="p-5 overflow-auto">

              {/* PROFILE IMAGE */}
              <label htmlFor="profilepic" className="flex justify-center relative cursor-pointer">

                <input
                  type="file"
                  id="profilepic"
                  className="hidden"
                  onChange={handleImageUpload}
                />

                <img
                  src={
                    preview
                      ? preview
                      : profileData.profile
                        ? profileData.profile.startsWith("https")
                          ? profileData.profile
                          : `${base_url}/uploadImg/${profileData.profile}`
                        : "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                  }
                  className="rounded-full border-4 border-[#d4af37]"
                  width="180px"
                  height="180px"
                />

                <div className="absolute bottom-5 right-10 bg-[#d4af37] text-black p-2 rounded-full">
                  <FaPen />
                </div>

              </label>

              {/* INPUTS */}
              <div className="flex flex-col gap-4 mt-6">

                <input
                  placeholder="Username"
                  value={profileData.username}
                  onChange={(e) =>
                    setProfileData({ ...profileData, username: e.target.value })
                  }
                  className="p-2 bg-[#1c1c24] text-white border border-[#2a2a2a] rounded-sm"
                />

                <input
                  type="password"
                  placeholder="Password"
                  value={profileData.password}
                  onChange={(e) =>
                    setProfileData({ ...profileData, password: e.target.value })
                  }
                  className="p-2 bg-[#1c1c24] text-white border border-[#2a2a2a] rounded-sm"
                />

                <input
                  type="password"
                  placeholder="Confirm Password"
                  value={profileData.cpassword}
                  onChange={(e) =>
                    setProfileData({ ...profileData, cpassword: e.target.value })
                  }
                  className="p-2 bg-[#1c1c24] text-white border border-[#2a2a2a] rounded-sm"
                />

                <textarea
                  placeholder="Bio"
                  value={profileData.bio}
                  onChange={(e) =>
                    setProfileData({ ...profileData, bio: e.target.value })
                  }
                  className="p-2 bg-[#1c1c24] text-white border border-[#2a2a2a] rounded-sm"
                  rows={4}
                />

              </div>
            </div>

            {/* FOOTER BUTTONS */}
            <div className="p-4 flex justify-end gap-2 border-t border-[#2a2a2a]">

              <button className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600">
                Reset
              </button>

              <button
                onClick={handleSubmit}
                className="px-4 py-2 bg-[#d4af37] text-black rounded hover:bg-[#f5cc4d]"
              >
                Submit
              </button>

            </div>

          </div>

        </div>
      )}
    </>
  )
}

export default Edit