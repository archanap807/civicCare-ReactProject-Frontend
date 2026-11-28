import React from 'react'

function Preloader() {
  return (
    <div className='flex justify-center flex-col items-center w-full h-screen'>
      <img src="https://upload.wikimedia.org/wikipedia/commons/b/b1/Loading_icon.gif?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original" alt="loading" />
      <p className='text-gray-400 text-sm'>Loading.....</p>
    </div>
  )
}

export default Preloader
