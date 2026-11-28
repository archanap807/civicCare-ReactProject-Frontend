import React, { useEffect, useState } from 'react'
import { FaFacebookF, FaInstagram, FaTwitter, FaUser } from 'react-icons/fa'
import { IoMenu } from 'react-icons/io5'
import { Link } from 'react-router-dom'
import axiosInstance from '../../api/axiosInstance'

function CitizenHeader() {

  const [toggle, setToggle] = useState(false)
  const [user, setUser] = useState(null)

  useEffect(() => {
    const updateUser = () => {
      const loggedUser = JSON.parse(
        sessionStorage.getItem("user") || "null"
      )
      setUser(loggedUser)
    }

    updateUser()

    window.addEventListener("profileUpdated", updateUser)

    return () => {
      window.removeEventListener("profileUpdated", updateUser)
    }
  }, [])

  return (
    <>
      {/* Header Top Part */}
      <div className="grid grid-cols-3 p-3 items-center bg-white">

        {/* Logo */}
        <div className="flex items-center">
          <img height={'30px'} width={'60px'} src="https://png.pngtree.com/png-vector/20230822/ourmid/pngtree-stylized-icon-of-parliament-building-with-a-stick-vector-png-image_6850978.png" alt="CivicCare-Logo" />
        </div>

        {/* Title */}
        <div className="md:flex flex-col justify-center items-center hidden">
          <h1 className="text-3xl font-bold text-teal-700">
            CivicCare
          </h1>
          <p className="text-sm text-gray-500">
            Your Voice, Our Priority
          </p>
        </div>

        {/* Login */}
        <div className="md:flex justify-center items-center hidden">
          <FaInstagram className="text-teal-700 " />
          <FaTwitter className="mx-2 text-teal-700 " />
          <FaFacebookF className="text-teal-700" />

          {
            user ? (
              <Link to="/citizen/profile" className='ms-3'>
                <img
                  src={
                    !user.picture
                      ? "https://png.pngtree.com/element_our/20200610/ourmid/pngtree-character-default-avatar-image_2237203.jpg"
                      : `${axiosInstance.defaults.baseURL}/uploads/${user.picture}`
                  }
                  alt="profile"
                  className="w-10 h-10 rounded-full object-cover border-2 border-teal-700"
                />
              </Link>
            ) :
              <Link to="/login" className="border border-teal-700 text-teal-700 rounded px-3 py-2 ms-3 flex items-center hover:bg-teal-700 hover:text-white">
                <FaUser className="me-1" />
                Login
              </Link>
          }



        </div>

      </div>

      {/* Navigation Part */}
      <nav className="bg-teal-800 w-full p-3 text-white md:flex justify-center items-center">

        {/*  Menu icon */}
        <div className="flex justify-between items-center text-2xl py-2 md:hidden">

          <span className="font-bold text-lg">CivicCare</span>

          <button onClick={() => setToggle(!toggle)}>
            <IoMenu />
          </button>

          {
            user ? (
              <Link to="/citizen/profile" className='ms-3'>
                <img
                  src={
                    !user.picture
                      ? "https://png.pngtree.com/element_our/20200610/ourmid/pngtree-character-default-avatar-image_2237203.jpg"
                      : `${axiosInstance.defaults.baseURL}/uploads/${user.picture}`
                  }
                  alt="profile"
                  className="w-10 h-10 rounded-full object-cover border-2 border-teal-700"
                />
              </Link>
            ) :
              <Link to="/login" className="border border-teal-700 text-teal-700 rounded px-3 py-2 ms-3 flex items-center hover:bg-teal-700 hover:text-white">
                <FaUser className="me-1" />
                Login
              </Link>
          }


        </div>

        {/* Navigation Links */}
        <ul className={toggle ? 'flex flex-col' : 'md:flex hidden'}>

          <li>
            <Link to="/" className="block md:mx-4 mt-2 md:mt-0 hover:text-teal-200">
              HOME
            </Link>
          </li>

          <li>
            <Link to="/citizen/register-complaint" className="block md:mx-4 mt-2 md:mt-0 hover:text-teal-200">
              REGISTER COMPLAINT
            </Link>
          </li>

          <li>
            <Link to="/citizen/my-complaint" className="block md:mx-4 mt-2 md:mt-0 hover:text-teal-200">
              MY COMPLAINTS
            </Link>
          </li>

          <li>
            <Link to="/contact" className="block md:mx-4 mt-2 md:mt-0 hover:text-teal-200">
              CONTACT
            </Link>
          </li>

        </ul>
      </nav>
    </>
  )
}

export default CitizenHeader
