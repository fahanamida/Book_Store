import React from 'react'
import { Link } from 'react-router-dom'

function PaymentError() {
  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-300 via-white to-red-300 px-4">
      <div className="bg-white/70 backdrop-blur-lg border border-white/30 shadow-2xl rounded-3xl p-6 sm:p-10 max-w-md w-full text-center animate-fade-in">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-800 mt-6">
          Payment Failed 
        </h1>
        {/* Message */}
        <p className="text-gray-600 mt-2 text-sm sm:text-base">
          Your payment has been processed Failed.
        </p>
        <img
          src="https://i0.wp.com/nrifuture.com/wp-content/uploads/2022/05/comp_3.gif?fit=800%2C600&ssl=1"
          alt="success gif"
          className="w-36 sm:w-44 mx-auto mt-4 rounded-lg"
          height={'120px'}
        />
        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <Link to={'/books'} className="w-full bg-black   text-white py-2.5 rounded-lg transition shadow-md">
            Go All Books
          </Link>
        </div>
      </div>
    </div>
    </>
  )
}

export default PaymentError
