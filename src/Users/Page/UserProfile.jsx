import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import Edit from '../components/Edit';
import base_url from '../../services/base_url';
import { useContext } from 'react';

import { ImBoxAdd } from "react-icons/im";
import { toast } from 'react-toastify';
import { addBookApi, getUserBooksApi , getBoughtBooksApi } from '../../services/allApi';

import { profileContext } from '../../contextApi/ContextApi';
import { removeBookUserApi } from '../../services/allApi';

function UserProfile() {

  const [sellStatus,setSellStatus]=useState(true)
  const [bookStatus,setBookStatus]=useState(false)
  const [purchaseStatus,setPurchaseStatus]=useState(false)

  const [bookDetails,setBookDetails]=useState({
    title:"",author:"",noOfPages:"",image:"",price:"",
    discountPrice:"",language:"",abstract:"",publisher:"",
    isbn:"",category:"",uploadImg:[]
  })

  const [preview,setPreview]=useState("")
  const [previewList,setPreviewList]=useState([])
  const [addedBooks,setAddedBooks]=useState([])
  const [boughtBooks,setBoughtBooks]=useState([])

  const [username,setUserName]=useState("")
  const [profileIamge,setProfileImage]=useState("")
  const [bio,setBio]=useState("")

  const {profileStatus,setProfileStatus}=useContext(profileContext)

  useEffect(()=>{
   if(bookStatus){
     getuserBookList()
   }
   if(purchaseStatus){
    getBoughtBooks()
   }
  },[bookStatus,purchaseStatus])

  useEffect(()=>{
    if(sessionStorage.getItem('token')){
      setUserName(sessionStorage.getItem('uname'))
      setProfileImage(sessionStorage.getItem('dp'))
      setBio(sessionStorage.getItem('bio'))
    }
  },[profileStatus])

  const handleBookImageUpload=(e)=>{
    const imgFile=e.target.files[0]
    const url=URL.createObjectURL(imgFile)
    setPreview(url)
    bookDetails.uploadImg.push(imgFile)
    const bookImgList=previewList
    bookImgList.push(url)
    setPreviewList(bookImgList)
  }

  const handleAddBookSubmit=async()=>{
    const {
      title,author,noOfPages,image,price,discountPrice,
      language,abstract,publisher,isbn,category,uploadImg
    }=bookDetails

    if(!title || !author || !noOfPages || !image || !price ||
       !discountPrice || !language || !abstract || !publisher ||
       !isbn || !category || uploadImg.length<=0){
      toast.warning("Enter valid Inputs!!")
      return
    }

    const formData=new FormData()
    formData.append('title',title)
    formData.append('author',author)
    formData.append('noOfPages',noOfPages)
    formData.append('image',image)
    formData.append('price',price)
    formData.append('discountPrice',discountPrice)
    formData.append('language',language)
    formData.append('abstract',abstract)
    formData.append('publisher',publisher)
    formData.append('isbn',isbn)
    formData.append('category',category)
    formData.append('uploadImg',uploadImg)

    const response=await addBookApi(formData)

    if(response.status===200){
      toast.success("Book Details Added Successfully")
    }else{
      toast.error("Book Details Uploading Failed")
    }
  }

  const getuserBookList = async()=>{
    const response = await getUserBooksApi()
    if(response.status===200){
      setAddedBooks(response.data)
    }
  }

  const handleRemoveBook=async(id)=>{
    const response=await removeBookUserApi(id)
    if(response.status===200){
      toast.success("Book Removed Successfully")
      getuserBookList()
    }else{
      toast.error("Book Removal Failed")
    }
  }

  const getBoughtBooks = async()=>{
    const response=await getBoughtBooksApi()
    if(response.status===200){
      setBoughtBooks(response?.data)
    }
  }

  return (
    <>
    <Header/>

    {/* 🌑 DARK GOLD WRAPPER */}
    <div className='min-h-[60vh] bg-[#0b0b0f] text-white flex flex-col'>

      {/* HEADER */}
      <div className='w-full bg-[#14141a] h-[30vh] relative border-b border-[#d4af37]'>
        <img
          src={
            profileIamge
            ? profileIamge.startsWith("https://lh3.googleusercontent.com/a/ACg8ocIXufSvLUE46Oia28aUiKklAIqnHjhYZImAfJjOVhGScOzitfum=s96-c")
              ? profileIamge
              : `${base_url}/uploadImg/${profileIamge}`
            : "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
          }
          style={{height:'250px'}}
          className='rounded-full absolute left-5 -bottom-25 border-4 border-[#d4af37]'
        />
      </div>

      {/* PROFILE INFO */}
      <div className='mt-30 px-5 md:px-20'>
        <div className='flex justify-between'>
          <h1 className="text-2xl text-[#d4af37]">{username}</h1>
          <Edit/>
        </div>
        <p className='text-gray-300 my-4'>{bio}</p>
      </div>

      {/* TABS */}
      <div className='flex justify-center items-center text-sm md:text-base my-10'>

        <div
          className={sellStatus
            ?'p-2 border border-[#d4af37] text-[#d4af37] bg-[#14141a] rounded-t-lg'
            :'p-2 border-b border-gray-700 cursor-pointer text-gray-300'}
          onClick={()=>{setSellStatus(true);setBookStatus(false);setPurchaseStatus(false)}}
        >
          Sell book
        </div>

        <div
          className={bookStatus
            ?'p-2 border border-[#d4af37] text-[#d4af37] bg-[#14141a] rounded-t-lg'
            :'p-2 border-b border-gray-700 cursor-pointer text-gray-300'}
          onClick={()=>{setSellStatus(false);setBookStatus(true);setPurchaseStatus(false)}}
        >
          Book Status
        </div>

        <div
          className={purchaseStatus
            ?'p-2 border border-[#d4af37] text-[#d4af37] bg-[#14141a] rounded-t-lg'
            :'p-2 border-b border-gray-700 cursor-pointer text-gray-300'}
          onClick={()=>{setSellStatus(false);setBookStatus(false);setPurchaseStatus(true)}}
        >
          Purchase History
        </div>

      </div>

      {/* SELL BOOK */}
      {sellStatus &&
        <div className='px-5 md:px-50 mb-10'>

          <div className='bg-[#14141a] border border-[#2a2a2a] p-4'>

            <h1 className="text-center my-5 text-2xl text-[#d4af37]">
              Book Details
            </h1>

            <div className='md:grid grid-cols-2 gap-3'>

              <div>
                <input className='p-3 bg-[#1c1c24] text-white border border-[#2a2a2a] mb-5 w-full'
                  placeholder='Title'
                  value={bookDetails.title}
                  onChange={(e)=>setBookDetails({...bookDetails,title:e.target.value})}
                />

                <input className='p-3 bg-[#1c1c24] text-white border border-[#2a2a2a] mb-5 w-full'
                  placeholder='Author'
                  value={bookDetails.author}
                  onChange={(e)=>setBookDetails({...bookDetails,author:e.target.value})}
                />

                <input className='p-3 bg-[#1c1c24] text-white border border-[#2a2a2a] mb-5 w-full'
                  placeholder='No of Pages'
                  value={bookDetails.noOfPages}
                  onChange={(e)=>setBookDetails({...bookDetails,noOfPages:e.target.value})}
                />

                <input className='p-3 bg-[#1c1c24] text-white border border-[#2a2a2a] mb-5 w-full'
                  placeholder='Image URL'
                  value={bookDetails.image}
                  onChange={(e)=>setBookDetails({...bookDetails,image:e.target.value})}
                />

                <input className='p-3 bg-[#1c1c24] text-white border border-[#2a2a2a] mb-5 w-full'
                  placeholder='Price'
                  value={bookDetails.price}
                  onChange={(e)=>setBookDetails({...bookDetails,price:e.target.value})}
                />

                <input className='p-3 bg-[#1c1c24] text-white border border-[#2a2a2a] mb-5 w-full'
                  placeholder='Discount Price'
                  value={bookDetails.discountPrice}
                  onChange={(e)=>setBookDetails({...bookDetails,discountPrice:e.target.value})}
                />

                <textarea className='p-3 bg-[#1c1c24] text-white border border-[#2a2a2a] w-full'
                  rows={7}
                  placeholder='Abstract'
                  value={bookDetails.abstract}
                  onChange={(e)=>setBookDetails({...bookDetails,abstract:e.target.value})}
                />
              </div>

              <div>

                <input className='p-3 bg-[#1c1c24] text-white border border-[#2a2a2a] mb-5 w-full'
                  placeholder='Publisher'
                  value={bookDetails.publisher}
                  onChange={(e)=>setBookDetails({...bookDetails,publisher:e.target.value})}
                />

                <input className='p-3 bg-[#1c1c24] text-white border border-[#2a2a2a] mb-5 w-full'
                  placeholder='Language'
                  value={bookDetails.language}
                  onChange={(e)=>setBookDetails({...bookDetails,language:e.target.value})}
                />

                <input className='p-3 bg-[#1c1c24] text-white border border-[#2a2a2a] mb-5 w-full'
                  placeholder='ISBN'
                  value={bookDetails.isbn}
                  onChange={(e)=>setBookDetails({...bookDetails,isbn:e.target.value})}
                />

                <input className='p-3 bg-[#1c1c24] text-white border border-[#2a2a2a] mb-5 w-full'
                  placeholder='Category'
                  value={bookDetails.category}
                  onChange={(e)=>setBookDetails({...bookDetails,category:e.target.value})}
                />

                {/* IMAGE - SAME AS YOUR ORIGINAL (NOT REMOVED) */}
                <label htmlFor="imginp" className='flex justify-center'>
                  <input type="file" className='hidden' id='imginp'
                    onChange={(e)=>handleBookImageUpload(e)}
                  />

                  {!preview ?
                    <img src="/uploadfile.png" className='w-[60%] cursor-pointer mx-auto'/>
                  :
                    <img src={preview} className='w-[60%] cursor-pointer mx-auto'/>
                  }
                </label>

                {preview &&
                  <div className='flex justify-around my-3'>
                    {previewList?.map((item)=>(
                      <img src={item} width='50px' alt='img'/>
                    ))}

                    {previewList.length < 3 &&
                      <label htmlFor="imginp">
                        <input type="file" className='hidden' id='imginp'
                          onChange={(e)=>handleBookImageUpload(e)}
                        />
                        <ImBoxAdd size={30} className='text-[#d4af37]'/>
                      </label>
                    }
                  </div>
                }

              </div>

            </div>

            <div className='flex justify-end gap-2 mt-5'>
              <button
                onClick={handleAddBookSubmit}
                className='bg-[#d4af37] text-black p-3 hover:bg-[#f5cc4d]'
              >
                Submit
              </button>

              <button className='bg-red-500 p-3 hover:bg-red-600'>
                Reset
              </button>
            </div>

          </div>
        </div>
      }

      {/* BOOK STATUS */}
      {bookStatus &&
        <div className='px-5 md:px-40 mb-5'>

          {addedBooks.length > 0 ? addedBooks.map((item)=>(
            <div className='bg-[#14141a] border border-[#2a2a2a] p-4 mb-6'>

              <div className='flex justify-between'>
                <h1 className='text-[#d4af37]'>{item.title}</h1>

                <button
                  onClick={()=>handleRemoveBook(item._id)}
                  className='text-red-400'
                >
                  Remove
                </button>
              </div>

              <h2 className='text-[#d4af37]'>₹{item.price}</h2>
              <p className='text-gray-300'>{item.abstract}</p>

              <img src={item.image} className='w-[120px] mt-3'/>

              <div className='mt-3'>
                {item.status=='pending'
                  ? <img src="./pending.jpeg" style={{height:'50px'}}/>
                  : <img src="./approve.png" style={{height:'50px'}}/>
                }
              </div>

            </div>
          )) : (
            <p className='text-gray-400 text-center'>No Books Added</p>
          )}

        </div>
      }

      {/* PURCHASE HISTORY */}
      {purchaseStatus &&
        <div className='px-5 md:px-50 mb-10'>

          {boughtBooks.length>0 ? boughtBooks.map((item)=>(
            <div className='bg-[#14141a] border border-[#2a2a2a] p-5 mb-5'>

              <h1 className='text-[#d4af37]'>{item.title}</h1>
              <h2 className='text-[#d4af37]'>${item.price}</h2>
              <p className='text-gray-300'>{item.abstract}</p>

              <img src="/buy.png" className='w-[200px] mt-3'/>

              <img src={item.image} className='w-[120px] mt-3'/>

            </div>
          )) : (
            <p className='text-gray-400 text-center'>No Purchases Yet</p>
          )}

        </div>
      }

    </div>

    <Footer/>
    </>
  )
}

export default UserProfile