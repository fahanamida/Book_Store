import React from 'react'
import { Link } from 'react-router-dom'

function Pnf() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[url('/pngbg.png')] bg-center bg-cover relative">

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/80"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-8 py-12 rounded-2xl border border-yellow-500 backdrop-blur-sm bg-black/40 shadow-[0_0_30px_rgba(234,179,8,0.2)]">

        <h1 className="text-8xl md:text-9xl font-extrabold text-yellow-400">
          404
        </h1>

        <h2 className="text-3xl font-bold mt-4 text-white">
          Page Not Found
        </h2>

        <p className="text-gray-300 mt-4 max-w-md">
          Sorry, the page you are looking for doesn't exist or may have been moved.
        </p>

        <Link to="/">
          <button className="mt-8 px-8 py-3 bg-yellow-500 text-black font-semibold rounded-lg hover:bg-yellow-400 transition duration-300 shadow-lg">
            Go Back Home
          </button>
        </Link>

      </div>
    </div>
  )
}

export default Pnf