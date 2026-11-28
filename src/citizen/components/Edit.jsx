
import React, { useEffect, useRef, useState } from 'react'
import { FaUser, FaPen, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa'
import { toast, ToastContainer } from 'react-toastify'
import { updateProfileAPI } from '../../service/allAPI'
import axiosInstance from '../../api/axiosInstance'


function Edit({ user, onProfileUpdated }) {

  const [offCanvas, setOffCanvas] = useState(false)
  const [username, setUsername] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [selectedImage, setSelectedImage] = useState(null)
  const fileInputRef = useRef(null)
  const [email,setEmail] = useState('')

  // load existing user details
  useEffect(() => {
    if (user) {
      setUsername(user.username || '')
      setPhone(user.phone || '')
      setAddress(user.address || '')
      setEmail(user.email || '')
    }
  }, [user])

  // update profile
  const handleUpdate = async () => {
    try {
      const formData = new FormData()

      formData.append("username", username)
      formData.append("phone", phone)
      formData.append("address", address)
      formData.append("email", email)

      if (selectedImage) {
        formData.append("picture", selectedImage)
      }

      const response = await updateProfileAPI(formData)

      if (response.status === 200) {
        const updatedUser = response.data

        // Update session storage
        const oldUser = JSON.parse(
          sessionStorage.getItem("user") || "{}"
        )

        sessionStorage.setItem(
          "user",
          JSON.stringify({ ...oldUser, ...updatedUser })
        )
        window.dispatchEvent(new Event("profileUpdated"))

        // Send updated data to parent component
        if (onProfileUpdated) {
          onProfileUpdated(updatedUser)
        }

        toast.success("profile updation successfull")
        setOffCanvas(false)
        setSelectedImage(null)
      }

    } catch (error) {
    console.log(error)

    if (error.response?.status === 409) {
        toast.error(error.response.data.message)
    } else {
        toast.error("Profile update failed")
    }
}
  }

  return (
    <>
      {/* Edit Button */}
      <button
        onClick={() => setOffCanvas(true)}
        className="flex items-center gap-2 bg-teal-700 text-white px-5 py-3 rounded-lg hover:bg-teal-800"
      >
        <FaPen />
        Edit
      </button>

      {/* OffCanvas */}
      {
        offCanvas &&
        <div>

          {/* Background Overlay */}
          <div
            onClick={() => setOffCanvas(false)}
            className="fixed inset-0 bg-black/50 z-40"
          ></div>

          {/* Edit Profile OffCanvas */}
          <div className="fixed top-0 right-0 h-full w-full sm:w-[450px] bg-white shadow-xl z-50 overflow-y-auto">

            {/* Header */}
            <div className="bg-teal-800 text-white px-6 py-5 flex items-center gap-4">

              {/* Profile Picture */}
              <img onClick={() => fileInputRef.current.click()}src={selectedImage? URL.createObjectURL(selectedImage): user?.picture? `${axiosInstance.defaults.baseURL}/uploads/${user.picture}`: "https://png.pngtree.com/element_our/20200610/ourmid/pngtree-character-default-avatar-image_2237203.jpg"
                }alt="Profile"className="w-16 h-16 rounded-full object-cover border-2 border-white cursor-pointer"/>

              <div>
                <h2 className="text-xl font-semibold">Edit Profile</h2>
                <p className="text-sm text-teal-100">Click the picture to change</p>
              </div>

            </div>

            {/* Form */}
            <div className="p-6 space-y-5">

              {/* Username */}
              <div>
                <label className="block text-gray-700 mb-2">Username</label>
                <div className="flex items-center border border-gray-300 rounded-lg px-3 focus-within:border-teal-600 focus-within:ring-1 focus-within:ring-teal-600">
                  <FaUser className="text-teal-700" />
                  <input value={username} onChange={(e) => setUsername(e.target.value)} type="text" placeholder="Enter username"
                    className="w-full p-3 outline-none bg-transparent text-black"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-gray-700 mb-2">Email Address</label>
                <div className="flex items-center border border-gray-300 rounded-lg px-3 focus-within:border-teal-600 focus-within:ring-1 focus-within:ring-teal-600">
                  <FaEnvelope className="text-teal-700" />
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter email" className="w-full p-3 outline-none bg-transparent text-black" />
                </div>
              </div>

              {/* Profile Picture */}
              <div>
                <input type="file" accept="image/*" ref={fileInputRef} hidden onChange={(e) => setSelectedImage(e.target.files[0])}/>
              </div>


              {/* Phone Number */}
              <div>
                <label className="block text-gray-700 mb-2">Phone Number</label>
                <div className="flex items-center border border-gray-300 rounded-lg px-3 focus-within:border-teal-600 focus-within:ring-1 focus-within:ring-teal-600">
                  <FaPhone className="text-teal-700" />
                  <input type="tel" value={phone} placeholder="Enter phone number" className="w-full p-3 outline-none bg-transparent text-black" onChange={(e) => setPhone(e.target.value)} />
                </div>
              </div>

              {/* Address */}
              <div>
                <label className="block text-gray-700 mb-2">Address</label>
                <div className="flex items-start border border-gray-300 rounded-lg px-3 focus-within:border-teal-600 focus-within:ring-1 focus-within:ring-teal-600">
                  <FaMapMarkerAlt className="text-teal-700 mt-4" />
                  <textarea placeholder="Enter your address" rows="3" value={address} onChange={(e) => setAddress(e.target.value)} className="w-full p-3 outline-none text-black resize-none bg-transparent"></textarea>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex justify-end gap-3 pt-5">
                <button type="button" onClick={() => setOffCanvas(false)} className="border bg-teal-400 border-gray-300 px-5 py-3 rounded-lg hover:bg-teal-500">
                  Cancel
                </button>

                <button type="button" className="bg-teal-700 hover:bg-teal-800 text-white px-5 py-3 rounded-lg" onClick={handleUpdate}>
                  Update Profile
                </button>
              </div>

            </div>
          </div>
        </div>
      }
      {/* toast container */}
      <ToastContainer position='top-center' theme='colored' autoClose={3000} />

    </>
  )
}

export default Edit
