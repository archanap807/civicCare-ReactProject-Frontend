import React, { useEffect, useState } from 'react'
import { FaFacebookF, FaInstagram, FaTwitter, FaUser } from 'react-icons/fa'
import { IoMenu } from 'react-icons/io5'
import { Link } from 'react-router-dom'
import axiosInstance from '../../api/axiosInstance'
import { getCitizenProfileAPI } from '../../service/allAPI'


function AdminHeader() {
  const [toggle, setToggle] = useState(false)
  const [user, setUser] = useState({})

  const getProfile = async () => {
    try {
      const result = await getCitizenProfileAPI()
      if (result.status === 200) {
        setUser(result.data)
      }
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    if (sessionStorage.getItem('token')) {
      getProfile()
    }
  }, [])

  const profileImage = user.picture
    ? `${axiosInstance.defaults.baseURL}/uploads/${user.picture}`
    : null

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

          <Link to="/admin/profile" className="ms-4">
            {
              profileImage ? (
                <img src={profileImage} alt="adminProfile" className="w-10 h-10 rounded-full object-cover border-2 border-teal-700" />
              ) : (
                <FaUser className='text-teal-700 text-2xl' />
              )

            }
          </Link>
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

          <Link to="/admin/profile">
            {profileImage ? (
              <img
                src={profileImage}
                alt="Admin Profile"
                className="w-9 h-9 rounded-full object-cover border-2 border-white"
              />
            ) : (
              <FaUser />
            )}
          </Link>

        </div>
      </nav>
    </>
  )
}

export default AdminHeader
