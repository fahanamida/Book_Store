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
  const [bookDetails,setBookDetails]=useState({title:"",author:"",noOfPages:"",image:"",price:"",
                    discountPrice:"",language:"",abstract:"",publisher:"",isbn:"",category:"",uploadImg:[]})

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
    // setPreviewList("")
   }
  // console.log(previewList)

  const handleAddBookSubmit=async()=>{
    console.log(bookDetails)
    const {title,author,noOfPages,image,price,discountPrice,language,abstract,publisher,isbn,category,uploadImg}=bookDetails
    if(!title || !author || !noOfPages || !image || !price ||  !discountPrice || !language || 
        !abstract || !publisher || !isbn || !category || uploadImg.length <=0){
          toast.warning("Enter valid Inputs!!")
        }
    else{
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
      if(response.status === 200){
        toast.success("Book Details Added Successfully")
        setBookDetails({
          title:"",author:"",noOfPages:"",image:"",price:"",
          discountPrice:"",language:"",abstract:"",publisher:"",isbn:"",category:"",uploadImg:[]
        })
      }
      else{
        toast.error("Book Details Uploading Failed")
      }
    }

  }

  const getuserBookList = async()=>{
    const response = await getUserBooksApi()
    console.log(response)
    if(response.status === 200){
      setAddedBooks(response.data)
    }
  }
    
  const handleRemoveBook=async(id) => {
    const response=await removeBookUserApi(id)
    if(response.status===200){
      toast.success("Book Removed Successfully")
      getuserBookList()
    }
    else{
      toast.error("Book Removal Failed")
    }
  }

  const getBoughtBooks = async()=>{
   const response=await getBoughtBooksApi()
   console.log(response.data)
   if(response.status===200){
      setBoughtBooks(response?.data)
   }
   else{
    console.log(response)
   }
  }

  return (
    <>
    <Header/>
      <div className='min-h-[60vh]'>
        <div className='w-full bg-cyan-950 h-[30vh] relative'>
          <img src={profileIamge?(profileIamge.startsWith("https://lh3.googleusercontent.com/a/ACg8ocIXufSvLUE46Oia28aUiKklAIqnHjhYZImAfJjOVhGScOzitfum=s96-c")?profileIamge:`${base_url}/uploadImg/${profileIamge}`):"https://cdn-icons-png.flaticon.com/512/3135/3135715.png"} style={{height:'250px'}} className='rounded-full absolute left-5 -bottom-25' 
          />
        </div>
        <div className='mt-30 px-5 md:px-20'>
          <div className='flex justify-between'>
            <h1 className="text-2xl">{username}</h1>
            <Edit/>
          </div>
          <p className='text-justify my-4'>{bio}</p>
        </div>
        <div className='flex justify-center items-center text-sm md:text-base my-10'>
          <div className={sellStatus?'p-2 border-gray-600 border-r border-t text-blue-600 border-l rounded-t-lg':'p-2 border-b border-gray-600 cursor-pointer'}
            onClick={()=>{setSellStatus(true);setBookStatus(false);setPurchaseStatus(false)}}>
              Sell book
          </div>
          <div className={bookStatus?'p-2 border-gray-600 border-r border-t border-l rounded-t-lg text-blue-600':'p-2 border-b  border-gray-600 cursor-pointer'}
            onClick={()=>{setSellStatus(false);setBookStatus(true);setPurchaseStatus(false)}}>
              Book Status
          </div>
          
          <div className={purchaseStatus?'p-2 border-gray-600 border-t border-l border-r rounded-t-lg text-blue-600':'p-2 border-b border-gray-600 cursor-pointer'}
            onClick={()=>{setSellStatus(false);setBookStatus(false);setPurchaseStatus(true)}}>
              Purchase History
          </div>
        </div>
        {sellStatus &&
          <div className='px-5 md:px-50 mb-10'>
            <div className='bg-gray-200 p-2'>
              <h1 className="text-center my-5 text-2xl">Book Details</h1>
              <div className='md:grid grid-cols-2 gap-3'>
                <div>
                  <input type="text" className='p-3 bg-white placeholder-gray-400 ronded-sm mb-5 w-full' placeholder='Title' value={bookDetails.title} onChange={(e)=>{setBookDetails({...bookDetails,title:e.target.value})}}/>
                  <input type="text" className='p-3 bg-white placeholder-gray-400 ronded-sm mb-5 w-full' placeholder='Auother'value={bookDetails.author} onChange={(e)=>{setBookDetails({...bookDetails,author:e.target.value})}} />
                  <input type="text" className='p-3 bg-white placeholder-gray-400 ronded-sm mb-5 w-full' placeholder='No of Pages'value={bookDetails.noOfPages} onChange={(e)=>{setBookDetails({...bookDetails,noOfPages:e.target.value})}} />
                  <input type="text" className='p-3 bg-white placeholder-gray-400 ronded-sm mb-5 w-full' placeholder='Image URL' value={bookDetails.image} onChange={(e)=>{setBookDetails({...bookDetails,image:e.target.value})}} />
                  <input type="text" className='p-3 bg-white placeholder-gray-400 ronded-sm mb-5 w-full' placeholder='Price' value={bookDetails.price} onChange={(e)=>{setBookDetails({...bookDetails,price:e.target.value})}} />
                  <input type="text" className='p-3 bg-white placeholder-gray-400 ronded-sm mb-5 w-full' placeholder='Discount Price' value={bookDetails.discountPrice} onChange={(e)=>{setBookDetails({...bookDetails,discountPrice:e.target.value})}}/>
                  <textarea name="" id=""className='w-full p-3 bg-white placeholder-gray-400 ronded-sm w-full' rows={'7'} placeholder='Abstract' value={bookDetails.abstract} onChange={(e)=>{setBookDetails({...bookDetails,abstract:e.target.value})}}></textarea>
                </div>
                <div>
                  <input type="text" className='p-3 bg-white placeholder-gray-400 ronded-sm mb-5 w-full' placeholder='Publisher'value={bookDetails.publisher} onChange={(e)=>{setBookDetails({...bookDetails,publisher:e.target.value})}} />
                  <input type="text" className='p-3 bg-white placeholder-gray-400 ronded-sm mb-5 w-full' placeholder='Language' value={bookDetails.language} onChange={(e)=>{setBookDetails({...bookDetails,language:e.target.value})}} />
                  <input type="text" className='p-3 bg-white placeholder-gray-400 ronded-sm mb-5 w-full' placeholder='ISBN' value={bookDetails.isbn} onChange={(e)=>{setBookDetails({...bookDetails,isbn:e.target.value})}} />
                  <input type="text" className='p-3 bg-white placeholder-gray-400 ronded-sm mb-5 w-full' placeholder='Category' value={bookDetails.category} onChange={(e)=>{setBookDetails({...bookDetails,category:e.target.value})}} />
                  <label htmlFor="imginp" className='flex justify-center' >
                    <input type="file" className='hidden' id='imginp'onChange={(e)=>{handleBookImageUpload(e)}}/>
                    {
                      !preview ?
                        <img src="/uploadfile.png"className='w-[60%] cursor-pointer mx-auto'  alt="" />
                      :
                      <img src={preview} className='w-[60%] cursor-pointer mx-auto' alt="" />
                    }
                    </label>
                  {
                  preview &&
                  <div className='flex justify-around my-3'>
                    {
                      previewList?.map((item)=>(
                        <img src={item} alt="img" width={'50px'} />
                      ))
                    }
                    {
                      previewList.length < 3 &&
                      <label htmlFor="imginp" className='flex justify-center'>
                        <input type="file" className='hidden' id='imginp' onChange={(e)=>{handleBookImageUpload(e)}} />
                        <ImBoxAdd size={'30px'} className='mt-5'/>
                      </label>
                    }
                  </div>
                  }
                </div>
              </div>
              <div className='flex justify-end gap-2'>
                <button className='bg-green-500 p-3 border-green-600 hover:bg-white hover:text-green-400 rounded-sm'
                  onClick={handleAddBookSubmit}>
                  Submit
                </button>
                <button className='bg-red-500 p-3 border-red-600 hover:bg-white hover:text-red-700 rounded-sm'>
                  Reset
                </button>
              </div>
            </div>
          </div>
        }
        {
          bookStatus &&
          <>
          {
          addedBooks.length > 0 ?
            <>
              <div className='px-5 md:px-40 mb-5 shadow-lg border-gray-50 '>
                {
                  addedBooks.map(item => (
                    <div className='w-full bg-white shadow-lg rounded-2xl p-4 mb-6'>
                      <div className='flex flex-col md:flex-row gap-5'>
                          <div className='md:w-1/3 w-full'>
                            <img
                              src={item.image}
                              alt="book"
                              className='object-cover rounded-xl' style={{height:'390px',width:'290px'}}
                            />
                          </div>
                          <div className='md:w-2/3 w-full flex flex-col justify-between'>
                            <div>
                              <div className='flex justify-between items-center'>
                                <h1 className='text-2xl font-bold'>
                                  {item.title}
                                </h1>
                                <button onClick={()=>{handleRemoveBook(item._id)}} className='bg-red-100 text-red-600 px-3 py-1 rounded-lg hover:bg-red-200'>
                                  Remove
                                </button>
                              </div>
                              <h2 className='text-green-600 font-semibold text-xl mt-2'>₹{item.price}</h2>
                              <p className='text-gray-600 mt-3'> {item.abstract}</p>
                            </div>
                          </div>
                      </div>
                        <div className='p-3'>
                          {
                          (item.status=='pending')?
                            <img src="./pending.jpeg" alt="pendingimg" style={{height:'50px' , width:'80px'}}/>
                            :
                            <img src="./approve.png" alt="approvedimg" style={{height:'50px' , width:'80px'}}/>
                          }                    
                        </div>
                    </div>
                  ))
                }
              </div>
            </>
            :
            <>
              {/* No Books */}
              <div className='px-5 md:px-40 mb-10 flex flex-col items-center'>
                <img
                  src="https://i.pinimg.com/originals/b4/13/34/b41334a036d6796c281a6e5cbb36e4b5.gif"
                  width={'300px'}
                  alt="nobooks"
                />
                <h1 className='text-2xl text-red-500 mt-3'>
                  No Books Added Yet
                </h1>
              </div>
            </>
          }
         </>
        }
        {
          purchaseStatus &&
          <>
          {
             boughtBooks.length>0 ?
             <div className='px-5 md:px-50 mb-10 shadow-lg border border-gray-100 p-4 flex flex-col justify-center items-center'>
              {
                boughtBooks.map(item=>(
                   <div className='w-full border shadow bg-white p-10'>
             <div className='flex justify-between'>
               <div>
                <h1 className='text-2xl font-bold'>{item.title}</h1>
                <h2 className='font-bold text-green-500'>${item.price}</h2>
                <p className=' text-sm text-justify mb-5'>{item.abstract}</p>
               </div>
               <div>
                <img src="/buy.png"
                  className='mx-auto' alt="purchased" style={{width:'500px'}}/>
               </div>
             </div>
             <div>
              <img src={item.image} alt="bookimg" style={{height:'300px', width:'250px'}} />
             </div>
            </div>
                ))
              }
           
          </div>
          
          :
          <div className='px-5 md:px-50 mb-10 shadow-lg border border-gray-100 p-4 flex flex-col justify-center items-center'>
            <img src="https://i.pinimg.com/originals/b4/13/34/b41334a036d6796c281a6e5cbb36e4b5.gif" className='' width={'300px'} alt="nobooks" />
            <h1 className='text-2xl text-red-500'>No Books Purchased Yet</h1>
          </div>
         }
        
       </>
        }
      </div>
    <Footer/>
    </>
  )
}

export default UserProfile