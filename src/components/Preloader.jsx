import React from 'react'

function Preloader() {
  return (
    <>
      <div className="flex justify-center items-center min-h-screen bg-[#e3e4d6]">
        <img src="https://static.wixstatic.com/media/8a96c5_9ff12799de5b4538bf65522a2f4decaf.gif"
        alt="no image"  style={{width:'50%'}}/>
      </div>
    </>
  )
}

export default Preloader
