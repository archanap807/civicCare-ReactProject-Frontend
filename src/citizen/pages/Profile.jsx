import React, { useEffect, useState } from 'react'
import CitizenHeader from '../components/CitizenHeader'
import { FaUser, FaSignOutAlt, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa'
import Edit from '../../citizen/components/Edit'
import { getCitizenProfileAPI } from '../../service/allAPI'
import axiosInstance from '../../api/axiosInstance'
import { useNavigate } from 'react-router-dom'

function Profile({header = <CitizenHeader/>}) {

  const [user, setUser] = useState({})
  const navigate = useNavigate()

  const getProfile = async () => {
    try {
      const result = await getCitizenProfileAPI()
      console.log(result);
      console.log(result.data);
      
      

      if (result.status === 200) {
        setUser(result.data)
      }

    } catch (error) {
      console.log(error.response?.data || error);

    }
  }


  useEffect(() => {
    getProfile()
  }, [])

  const handleLogout = ()=>{
    sessionStorage.removeItem('token')
    navigate('/login',{replace:true})
  }

  return (
    <>
      {header}
      <div className="min-h-screen bg-gray-50">

        {/* Profile Heading */}
        <div className="bg-teal-800 text-white px-6 py-10 flex flex-col items-center">
          <div className="relative w-32 h-32">
            <img src={ !user.picture ? "https://png.pngtree.com/element_our/20200610/ourmid/pngtree-character-default-avatar-image_2237203.jpg": `${axiosInstance.defaults.baseURL}/uploads/${user.picture}`}
              alt="Profile" className="w-full h-full rounded-full border-4 border-white object-cover"/>
          </div>

          <h2 className="text-2xl font-bold mt-4">{user.username}</h2>
          <p className="text-teal-100 mt-1">{user.role}</p>
        </div>

        <div className="max-w-6xl mx-auto px-6 py-12">

          {/* Personal Information */}
          <div className="bg-white rounded-2xl shadow-md p-6 md:p-10">

            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-semibold text-teal-900">
                Personal Information
              </h2>

              <Edit user={user} onProfileUpdated={(updatedUser) => setUser(updatedUser)} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

              {/* Username */}
              <div className="flex items-center gap-5 border-b pb-5">
                <FaUser className="text-teal-700 text-2xl" />
                <div>
                  <p className="text-gray-500 text-sm">Username</p>
                  <h3 className="text-lg font-medium">{user.username}</h3>
                </div>

              </div>

              {/* Email */}
              <div className="flex items-center gap-5 border-b pb-5">
                <FaEnvelope className="text-teal-700 text-2xl" />
                <div>
                  <p className="text-gray-500 text-sm">Email Address</p>
                  <h3 className="text-lg font-medium">{user.email}</h3>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-5 border-b pb-5">
                <FaPhone className="text-teal-700 text-2xl" />
                <div>
                  <p className="text-gray-500 text-sm">Phone Number</p>
                  <h3 className="text-lg font-medium">{user.phone || "Not added"}</h3>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-center gap-5 border-b pb-5 md:col-span-2">
                <FaMapMarkerAlt className="text-teal-700 text-2xl" />
                <div>
                  <p className="text-gray-500 text-sm">Address</p>
                  <h3 className="text-lg font-medium">{user.address || "Not added"}</h3>
                </div>
              </div>

            </div>
          </div>

          {/* Logout Button */}
          <div className="flex justify-center mt-12">
            <button onClick={handleLogout} className="flex items-center gap-3 bg-red-600 hover:bg-red-700 text-white px-10 py-4 rounded-xl text-lg font-semibold shadow-md">
              <FaSignOutAlt />
              Logout
            </button>
          </div>

        </div>
      </div>
    </>
  )
}

export default Profile
