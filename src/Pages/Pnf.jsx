import React from 'react'
import { Link } from 'react-router-dom'

function Pnf() {
  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-[url('/pngbg.png')]  bg-center bg-fixed bg-no-repeat bg-cover">
      <div className=" shadow-2xl rounded-2xl p-10 text-center ">
        <h1 className="text-8xl font-extrabold text-purple-600">404</h1>
        <h2 className="text-2xl font-bold mt-4 text-gray-800">
          Page Not Found
        </h2>
        <p className="text-gray-900 mt-2">
          Sorry, the page you are looking for doesn't exist or has been moved.
        </p>
        <Link to="/">
          <button className="mt-6 bg-purple-900 text-white px-6 py-2 rounded-lg">
            Go Back Home
          </button>
        </Link>
      </div>

    </div>
    </>
  )
}

export default Pnf
