import React, { useState, useEffect } from 'react'

import Footer from '../../components/Footer'
import AdminHeader from '../components/AdminHeader'
import AdminSidebar from '../components/AdminSidebar'

import base_url from '../../services/base_url'

import {
  adminApproveBookApi,
  getAdminBooksApis,
  getAdminUsersApis
} from '../../services/allApi'

import { toast } from 'react-toastify'

function BookList() {

  const [bookStatus, setBookStatus] = useState(true)
  const [userStatus, setUserStatus] = useState(false)

  const [bookList, setBooklist] = useState([])
  const [userList, setUserList] = useState([])

  useEffect(() => {
    if (bookStatus) getBookList()
    if (userStatus) getUserList()
  }, [bookStatus, userStatus])

  const getBookList = async () => {
    const response = await getAdminBooksApis()
    if (response.status === 200) {
      setBooklist(response.data)
    }
  }

  const getUserList = async () => {
    const response = await getAdminUsersApis()
    if (response.status === 200) {
      setUserList(response.data)
    }
  }

  const handleBookApproved = async (id) => {
    const response = await adminApproveBookApi(id)
    if (response.status === 200) {
      toast.success("Book Approved")
      getBookList()
    } else {
      toast.error("Something went wrong")
    }
  }

  const tabStyle = (active) =>
    active
      ? "p-3 border border-[#d4af37] bg-[#14141a] text-[#d4af37] rounded-t-sm cursor-pointer"
      : "p-3 border-b border-[#2a2a2a] text-gray-400 cursor-pointer hover:text-[#d4af37]"

  return (
    <>
      <AdminHeader />

      <div className='min-h-[60vh] grid grid-cols-1 md:grid-cols-4 bg-[#0b0b0f] text-white'>

        {/* SIDEBAR */}
        <div className='md:col-span-1'>
          <AdminSidebar />
        </div>

        {/* MAIN */}
        <div className='md:col-span-3 px-3 md:px-6 py-5'>

          <h2 className='text-center text-2xl text-[#d4af37] mb-6 font-semibold'>
            Admin Resources
          </h2>

          {/* TABS */}
          <div className='flex justify-center'>
            <div onClick={() => { setBookStatus(true); setUserStatus(false) }}
              className={tabStyle(bookStatus)}>
              All Books
            </div>

            <div onClick={() => { setBookStatus(false); setUserStatus(true) }}
              className={tabStyle(userStatus)}>
              Users
            </div>
          </div>

          {/* BOOKS */}
          {bookStatus && (
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6'>

              {bookList.length > 0 ? bookList.map(item => (
                <div key={item._id}
                  className='bg-[#14141a] border border-[#2a2a2a] rounded-lg p-4 shadow-lg'>

                  <img
                    src={item?.image}
                    className='w-full h-[280px] object-cover rounded-md'
                    alt=""
                  />

                  <h2 className='text-xl mt-3 text-[#d4af37] font-semibold'>
                    {item?.title}
                  </h2>

                  <p className='text-gray-400 text-sm'>
                    {item?.abstract?.slice(0, 60)}...
                  </p>

                  <h4 className='text-lg text-green-400 mt-2'>
                    ₹{item?.price}
                  </h4>

                  {item?.status === "pending" ? (
                    <button
                      onClick={() => handleBookApproved(item._id)}
                      className='w-full mt-3 py-2 bg-[#d4af37] text-black rounded hover:bg-[#f5cc4d]'
                    >
                      Approve
                    </button>
                  ) : (
                    <div className='text-green-400 mt-3 font-semibold text-center'>
                      Approved
                    </div>
                  )}

                </div>
              )) : (
                <h2 className='text-gray-400 text-center w-full'>No Books Available</h2>
              )}

            </div>
          )}

          {/* USERS */}
          {userStatus && (
            <div className='flex flex-wrap justify-center gap-5 mt-6'>

              {userList.length > 0 ? userList.map(item => (
                <div key={item._id}
                  className='bg-[#14141a] border border-[#2a2a2a] rounded-lg p-4 w-[280px]'>

                  <div className='flex gap-3 items-center'>

                    <img
                      src={
                        item.profile
                          ? item.profile.startsWith("https://lh3.googleusercontent.com")
                            ? item.profile
                            : `${base_url}/uploadImg/${item.profile}`
                          : "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                      }
                      className='w-12 h-12 rounded-full border border-[#d4af37]'
                      alt="profile"
                    />

                    <div className='overflow-hidden'>
                      <h2 className='text-[#d4af37] font-semibold'>
                        {item.username}
                      </h2>
                      <p className='text-gray-400 text-xs break-all'>
                        {item.email}
                      </p>
                    </div>

                  </div>

                  <p className='text-gray-500 text-xs mt-3 break-all'>
                    ID: {item._id}
                  </p>

                </div>
              )) : (
                <h2 className='text-gray-400'>No Users Found</h2>
              )}

            </div>
          )}

        </div>
      </div>

      <Footer />
    </>
  )
}

export default BookList