import React from 'react'
import { Link } from 'react-router-dom'
import { FaExclamationTriangle, FaHome } from 'react-icons/fa'

function PageNotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="text-center max-w-md">

        <h1 className="text-8xl font-bold text-blue-700">
          404
        </h1>

        <div className="flex justify-center my-5">
          <FaExclamationTriangle className="text-5xl text-yellow-500" />
        </div>

        <h2 className="text-2xl font-bold text-gray-800 mb-3">
          Page Not Found!
        </h2>

        <p className="text-gray-600 mb-7">
          Sorry, the page you are looking for doesn't exist
          or may have been moved.
        </p>

        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-lg transition"
        >
          <FaHome />
          Back to Home
        </Link>

      </div>
    </div>
  )
}

export default PageNotFound