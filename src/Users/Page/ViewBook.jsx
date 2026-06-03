import React, { useEffect } from "react";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { loadStripe } from "@stripe/stripe-js";
import { FaEye } from "react-icons/fa";
import { FaAnglesLeft } from "react-icons/fa6";
import { IoClose } from "react-icons/io5";
import { FaCamera } from "react-icons/fa";

import Header from '../components/Header'
import Footer from '../../components/Footer'
import { getBookByIdApi, purchaseBookApi } from "../../services/allApi";
import { toast } from "react-toastify";

function ViewBook() {
  const [modalStatus,setModalStatus]=useState(false)
  const [bookData,setBookData] = useState({})
  const {id} = useParams()
  console.log(id)

 useEffect(()=>{
  if(sessionStorage.getItem('token')){
   getBookData()
  }
 },[])

 const getBookData = async()=>{
  const response = await getBookByIdApi(id) 
  console.log(response.data)
  if(response?.status===200){
    setBookData(response?.data)
  }
 }

 const handlePayment=async()=>{
  const stripe=await loadStripe("pk_test_51TPETND0abxktg7wNYG33FupeaX9HbO4MmjBWJxpq3yE72T0iXmXCkO8ayD8O4i8MRN4w1mAea2X2e9YaMyCxDIS00figOjGRo")
  const response=await purchaseBookApi(bookData)
  if(response.status==200){
    if(response.data.checkoutPaymentUrl){
      //redirecting to payment gateway
      window.location.href=response.data?.checkoutPaymentUrl
    }
    else{
      toast.warning("Payment gate way error")
    }
  }
  else{
    toast.error("Something Went wrong")
  }
 }

  return (
    <>
      <Header/>
      <div className="min-h-[60vh] p-5">
        <div className="border p-7 md:grid grid-cols-4">
          <div className="col-span-1">
            <img
              src={bookData?.image}
              alt="book" style={{height:'350px',width:'320px'}}
            />
          </div>
          <div className="col-span-3">
            <h1 className="text-center font-bold">
              {bookData?.title}
            </h1>
            <p className="text-center text-violet-600">{bookData?.author}</p>

            <div className="flex justify-end">
              <button className="text-xl text-gray-500">
              <FaEye onClick={()=>{setModalStatus(true)}}/>
              </button>
            </div>

            <div className="my-5 grid grid-cols-1 gap-4 md:grid-cols-3 font-semibold">
                <span className="font-semibold">Publisher :{bookData?.publisher}</span>
                <span className="font-semibold">Language : {bookData?.language}</span>
                <span className="font-semibold">No.Of Pages : {bookData?.noOfPages}</span>
        
                <span className="font-semibold">Seller Mail : {bookData?.userMail}</span>
                <span className="font-semibold">Real Price : &#8377;{bookData?.price}</span>
                <span className="font-semibold">ISBN : {bookData?.isbn}</span>
            </div>

              <p className="my-5 text-justify ">
               {bookData?.abstract}
              </p>

            <div className="flex md:justify-end justify-center gap-5">
              <button className="flex gap-2 bg-blue-600/80 items-center p-2 rounded-sm text-white">
              <FaAnglesLeft /> Back
              </button>

              <button className="bg-green-500/95 text-white p-2 rounded-sm" onClick={handlePayment}>
              Buy <span>&#8377;{bookData?.discountPrice}</span>
              </button>
            </div>
          </div>
        </div>
        {
          modalStatus &&
          <div className="relative z-10" onClick={()=>{setModalStatus(false)}}>
            <div className="bg-gray-500/75 fixed inset-0">
              <div className="flex justify-center items-center min-h-screen">
                <div className="bg-white rounded-2xl" style={{height:'500px',width:'900px'}}>
                  <div className="bg-black text-white flex justify-between items-center p-3 rounded-t-2xl">
                    <h1 className="text-xl">Book Images</h1>
                    <button>
                      <IoClose />
                    </button>
                  </div>
                  <h2 className="text-lg text-blue-600 flex gap-3 items-center m-3">
                    <FaCamera />
                    Camera click of the book in the hand of seller
                  </h2>
                  {/* Images */}
                  <div className="flex gap-5 overflow-x-auto"> 
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-gVUgOqZ7aabPqsUXL5_OogJNzHBoCEUglQ&s" alt="" width={'300px'}/>
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-gVUgOqZ7aabPqsUXL5_OogJNzHBoCEUglQ&s" alt="" width={'300px'}/>
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-gVUgOqZ7aabPqsUXL5_OogJNzHBoCEUglQ&s" alt="" width={'300px'}/>
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-gVUgOqZ7aabPqsUXL5_OogJNzHBoCEUglQ&s" alt="" width={'300px'}/>
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-gVUgOqZ7aabPqsUXL5_OogJNzHBoCEUglQ&s" alt="" width={'300px'}/>
                  </div>
                </div>
              </div>
            </div>
          </div>
        }

      </div>
      <Footer/>
    </>
  );
}

export default ViewBook;