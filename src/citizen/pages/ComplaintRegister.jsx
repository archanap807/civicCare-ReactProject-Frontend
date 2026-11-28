
import React, { useState, useEffect, useRef } from 'react'
import CitizenHeader from '../components/CitizenHeader'
import { FaPaperPlane, FaImage, FaMapMarkerAlt, FaTimes, FaClipboardList } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { toast, ToastContainer } from 'react-toastify'
import { addComplaintAPI } from '../../service/allAPI'



function RegisterComplaint() {
  const [preview, setPreview] = useState('')
  const [formData, setFormData] = useState({ title: '', category: '', location: '', landmark: '', description: '' })
  const [picture, setPicture] = useState(null)
  const [loading, setLoading] = useState(false)
  const fileInputRef = useRef(null)
  const [customCategory, setCustomCategory] = useState(false)

  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview)
      }
    }
  }, [preview])

  // handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  // handle image upload
  const handleImageChange = (e) => {
    const imagefile = e.target.files[0]
    if (imagefile) {
      if (!imagefile.type.startsWith('image/')) {
        toast.warning('please select an image file')
        e.target.value = ''
        return
      }
      setPicture(imagefile)
      const imageURL = URL.createObjectURL(imagefile)
      setPreview(imageURL)
    }
  }

  // Remove selected image
  const removeImage = () => {
    setPicture(null)
    setPreview('')

    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const resetForm = () => {
    setFormData({ title: '', category: '', location: '', landmark: '', description: '' })
    setPicture(null)
    setPreview(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  // submit complaint 

  const handleSubmit = async (e) => {
    e.preventDefault()
    const { title, category, location, description } = formData
    if (!title || !category || !location || !description || !picture) {
      toast.info('Please fill all required fields and upload an image')
      return
    }
    try {
      setLoading(true)

      // create formdata
      const reqBody = new FormData()

      reqBody.append('title', formData.title)
      reqBody.append('category', formData.category)
      reqBody.append('location', formData.location)
      reqBody.append('landmark', formData.landmark)
      reqBody.append('description', formData.description)
      reqBody.append('picture', picture)

      const result = await addComplaintAPI(reqBody)

      if (result.data.success) {
        toast.success('Complaint Submitted Successfully!')
        console.log("Complaint Submission Response:", result.data)
        console.log("Submitted Complaint:", result.data.complaint)
        resetForm()
      } else {
        toast.warning(result.data.message || 'Complaint Submitted Failed!')
      }

    } catch (error) {
      console.log('Complaint submission error:', error);
      toast.error(error.response?.data?.message ||
        'Failed to submit complaint')

    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <CitizenHeader />
      <div className="min-h-screen bg-gray-100 px-4 py-10 sm:px-6">

        <div className="mx-auto max-w-7xl px-4 py-10">
          {/* Heading */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-teal-800 text-center">Register a Complaint</h1>
            <p className="mt-2 text-gray-500 text-center"> Submit your complaint with the necessary details and evidence.</p>
          </div>

          {/* Main Layout */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">

            {/*  Category Section */}
            <div className="lg:col-span-1">
              <div className="sticky top-6 space-y-6">

                {/* Category Filter */}
                <div className="p-5 rounded-lg shadow-sm">
                  <h2 className="text-lg font-semibold text-teal-800 mb-4">
                    Filter by Category
                  </h2>

                  <div className="space-y-3">
                    {['All Categories', 'Road Damage', 'Waste Management', 'Water Supply', 'Streetlight', 'Drainage Problem', 'Public Health', 'Other'].map((category, index) => (
                      <label key={index} className="flex items-center gap-3 text-gray-600 cursor-pointer">

                        <input
                          type="radio"
                          name="categoryFilter"
                          value={category}
                          checked={
                            category === 'Other'
                              ? customCategory
                              : category === 'All Categories'
                                ? formData.category === '' && !customCategory
                                : formData.category === category
                          }
                          onChange={() => {
                            if (category === 'All Categories') {
                              setFormData({ ...formData, category: '' })
                              setCustomCategory(false)
                            } else if (category === 'Other') {
                              setFormData({ ...formData, category: '' })
                              setCustomCategory(true)
                            } else {
                              setFormData({ ...formData, category })
                              setCustomCategory(false)
                            }
                          }}
                          className="accent-teal-700"
                        />

                        <span>{category}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Complaint Details Link */}
                <Link to={sessionStorage.getItem('token') ? '/citizen/my-complaint' : '#'} onClick={(e) => {
                    if (!sessionStorage.getItem('token')) {
                      e.preventDefault()
                      toast.warning('Please login to view your complaints')
                    }
                  }}
                   className="flex w-full items-center justify-center gap-3 rounded-lg bg-teal-700 px-4 py-3 font-semibold text-white transition hover:bg-teal-800">
                  My Complaints<FaClipboardList />
                </Link>
              
              </div>
            </div>

            {/* Right Form Section */}
            <div className="lg:col-span-3">
              <div className="py-4">
                <form className="space-y-6" onSubmit={handleSubmit}>
                  {/* Title */}
                  <div>
                    <label className="mb-2 block font-semibold text-gray-700">Complaint Title *</label>
                    <input type="text" placeholder="Enter complaint title" name='title' value={formData.title} onChange={handleChange} required className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none:border-teal-600 focus:ring-2 focus:ring-teal-100" />
                  </div>

                  {/* complaint category if click others */}
                  <div>
                    <label className="mb-2 block font-semibold text-gray-700">Complaint category *</label>
                    <input type="text" placeholder="Enter complaint category" required value={formData.category}
                      onChange={handleChange} className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100" name='category' />
                  </div>
                  {/* Location */}
                  <div>
                    <label className="mb-2 block font-semibold text-gray-700"> Complaint Location * </label>
                    <div className="relative">
                      <FaMapMarkerAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-teal-700" />
                      <input type="text" value={formData.location}
                        onChange={handleChange} name='location' placeholder="Enter area, ward, or address" required className="w-full rounded-lg border border-gray-300 py-3 pl-11 pr-4 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100" />
                    </div>
                  </div>

                  {/* Landmark */}
                  <div>
                    <label className="mb-2 block font-semibold text-gray-700">Nearby Landmark (Optional)</label>
                    <input type="text" value={formData.landmark} onChange={handleChange} name='landmark' placeholder="e.g. Near the public library" className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100" />
                  </div>

                  {/* Description */}
                  <div>
                    <label className="mb-2 block font-semibold text-gray-700">Complaint Description *</label>
                    <textarea rows="5"
                      required value={formData.description}
                      onChange={handleChange} name='description' placeholder="Explain the issue and how it affects the public..." className="w-full resize-none rounded-lg border border-gray-300 px-4  py-3 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100" />
                  </div>

                  {/* Image Upload */}
                  <div>
                    <label className="mb-2 block font-semibold text-gray-700">Upload Photo *</label>

                    <label className="flex min-h-56 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 px-5 py-8 text-center transition hover:border-teal-600 hover:bg-teal-50">
                      {preview ?
                        <div className="relative">
                          <img src={preview} alt="Complaint preview" className="max-h-48 rounded-xl object-contain" />

                          <button type="button" onClick={removeImage} className="absolute -right-3 -top-3 rounded-full bg-red-500 p-2 text-white"><FaTimes /> </button>
                        </div>
                        :
                        <>
                          <FaImage className="mb-4 text-5xl text-teal-700" />

                          <p className="text-lg text-gray-600">Click to upload an image</p>

                          <p className="mt-2 text-sm text-gray-500">Required evidence of the issue</p>
                        </>
                      }

                      <input type="file" ref={fileInputRef} name='picture' onChange={handleImageChange} accept="image/*" className="hidden" />
                    </label>
                  </div>

                  {/* Submit */}
                  <button type="submit" disabled={loading} className="flex w-full items-center justify-center gap-3 rounded-xl bg-teal-700 px-6 py-4 font-semibold text-white transition hover:bg-teal-800"> <FaPaperPlane />
                    {loading ? 'Submitting...' : 'Submit Complaint'}</button>
                  <p className="text-center text-sm text-gray-500"> Please provide accurate information to help authorities resolve the issue.</p>
                </form>
              </div>
            </div>

          </div>
        </div>
      </div>
      {/* toast container */}
      <ToastContainer position='top-center' theme='colored' autoClose={3000} />
    </>
  )
}

export default RegisterComplaint
