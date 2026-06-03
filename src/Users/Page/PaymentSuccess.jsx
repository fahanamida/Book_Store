import React from "react";
import { Link } from "react-router-dom";
function PaymentSuccess() {
  return (
    <>
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-100 via-white to-green-200 px-4">
      <div className="bg-white/70 backdrop-blur-lg border border-white/30 shadow-2xl rounded-3xl p-6 sm:p-10 max-w-md w-full text-center animate-fade-in">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-800 mt-6">
          Payment Successful 🎉
        </h1>
        {/* Message */}
        <p className="text-gray-600 mt-2 text-sm sm:text-base">
          Your payment has been processed successfully. Thank you for your purchase!
        </p>

        {/* GIF */}
        <img
          src="https://miro.medium.com/1*Tt1d7z553M0-vKfo0N9Krw.gif"
          alt="success gif"
          className="w-36 sm:w-44 mx-auto mt-4 rounded-lg"
          height={'120px'}
        />

        {/* Buttons */}
        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <Link to={'/user-profile'} className="w-full bg-green-500 hover:bg-green-600 text-white py-2.5 rounded-lg transition shadow-md">
            Go To Profile
          </Link>
        </div>

      </div>
    </div>
    </>
  );
}

export default PaymentSuccess;