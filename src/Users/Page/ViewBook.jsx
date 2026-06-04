import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { loadStripe } from "@stripe/stripe-js";
import { FaEye } from "react-icons/fa";
import { FaAnglesLeft } from "react-icons/fa6";
import { IoClose } from "react-icons/io5";
import { FaCamera } from "react-icons/fa";

import Header from "../components/Header";
import Footer from "../../components/Footer";
import { getBookByIdApi, purchaseBookApi } from "../../services/allApi";
import { toast } from "react-toastify";

function ViewBook() {
  const [modalStatus, setModalStatus] = useState(false);
  const [bookData, setBookData] = useState({});
  const { id } = useParams();

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      getBookData();
    }
  }, []);

  const getBookData = async () => {
    const response = await getBookByIdApi(id);
    if (response?.status === 200) {
      setBookData(response?.data);
    }
  };

  const handlePayment = async () => {
    const stripe = await loadStripe(
      "pk_test_51TPETND0abxktg7wNYG33FupeaX9HbO4MmjBWJxpq3yE72T0iXmXCkO8ayD8O4i8MRN4w1mAea2X2e9YaMyCxDIS00figOjGRo"
    );

    const response = await purchaseBookApi(bookData);

    if (response.status === 200) {
      if (response.data.checkoutPaymentUrl) {
        window.location.href = response.data?.checkoutPaymentUrl;
      } else {
        toast.warning("Payment gateway error");
      }
    } else {
      toast.error("Something went wrong");
    }
  };

  return (
    <>
      <Header />

      {/* MAIN BACKGROUND */}
      <div className="min-h-[60vh] p-5 bg-[#0b0b0b] text-white">

        {/* CARD */}
        <div className="border border-[#d4af37]/40 p-7 md:grid grid-cols-4 bg-[#111] rounded-xl shadow-lg">

          {/* IMAGE */}
          <div className="col-span-1 flex justify-center">
            <img
              src={bookData?.image}
              alt="book"
              style={{ height: "350px", width: "320px" }}
              className="rounded-lg border border-[#d4af37]/30"
            />
          </div>

          {/* DETAILS */}
          <div className="col-span-3">

            {/* TITLE */}
            <h1 className="text-center font-bold text-2xl text-[#d4af37]">
              {bookData?.title}
            </h1>

            <p className="text-center text-[#f5d76e]">
              {bookData?.author}
            </p>

            {/* VIEW ICON */}
            <div className="flex justify-end mt-2">
              <button className="text-xl text-[#d4af37] hover:text-[#f5d76e] transition">
                <FaEye onClick={() => setModalStatus(true)} />
              </button>
            </div>

            {/* INFO GRID */}
            <div className="my-5 grid grid-cols-1 gap-4 md:grid-cols-3 font-semibold text-gray-300">

              <span>Publisher : {bookData?.publisher}</span>
              <span>Language : {bookData?.language}</span>
              <span>No. of Pages : {bookData?.noOfPages}</span>

              <span>Seller Mail : {bookData?.userMail}</span>

              <span>
                Real Price : <span className="text-[#d4af37]">₹{bookData?.price}</span>
              </span>

              <span>ISBN : {bookData?.isbn}</span>
            </div>

            {/* DESCRIPTION */}
            <p className="my-5 text-justify text-gray-300 leading-relaxed">
              {bookData?.abstract}
            </p>

            {/* BUTTONS */}
            <div className="flex md:justify-end justify-center gap-5">

              <button className="flex gap-2 bg-gray-800 border border-[#d4af37] items-center p-2 rounded-sm text-[#d4af37] hover:bg-[#d4af37] hover:text-black transition">
                <FaAnglesLeft /> Back
              </button>

              <button
                className="bg-[#d4af37] text-black font-semibold p-2 rounded-sm hover:bg-[#f5d76e] transition"
                onClick={handlePayment}
              >
                Buy <span>₹{bookData?.discountPrice}</span>
              </button>

            </div>
          </div>
        </div>

        {/* MODAL */}
        {modalStatus && (
          <div className="relative z-10" onClick={() => setModalStatus(false)}>

            <div className="bg-black/80 fixed inset-0 backdrop-blur-sm">

              <div className="flex justify-center items-center min-h-screen">

                <div
                  className="bg-[#111] border border-[#d4af37]/40 rounded-2xl shadow-2xl"
                  style={{ height: "500px", width: "900px" }}
                  onClick={(e) => e.stopPropagation()}
                >

                  {/* HEADER */}
                  <div className="bg-black text-[#d4af37] flex justify-between items-center p-3 rounded-t-2xl border-b border-[#d4af37]/30">

                    <h1 className="text-xl">Book Images</h1>

                    <button
                      className="hover:text-[#f5d76e] transition"
                      onClick={() => setModalStatus(false)}
                    >
                      <IoClose />
                    </button>

                  </div>

                  {/* SUB TITLE */}
                  <h2 className="text-lg text-[#f5d76e] flex gap-3 items-center m-3">
                    <FaCamera />
                    Camera click of the book in the hand of seller
                  </h2>

                  {/* IMAGES */}
                  <div className="flex gap-5 overflow-x-auto p-3">

                    <img
                      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-gVUgOqZ7aabPqsUXL5_OogJNzHBoCEUglQ&s"
                      alt=""
                      width="300px"
                      className="rounded-md border border-[#d4af37]/30"
                    />

                    <img
                      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-gVUgOqZ7aabPqsUXL5_OogJNzHBoCEUglQ&s"
                      alt=""
                      width="300px"
                      className="rounded-md border border-[#d4af37]/30"
                    />

                    <img
                      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-gVUgOqZ7aabPqsUXL5_OogJNzHBoCEUglQ&s"
                      alt=""
                      width="300px"
                      className="rounded-md border border-[#d4af37]/30"
                    />

                    <img
                      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-gVUgOqZ7aabPqsUXL5_OogJNzHBoCEUglQ&s"
                      alt=""
                      width="300px"
                      className="rounded-md border border-[#d4af37]/30"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>

      <Footer />
    </>
  );
}

export default ViewBook;