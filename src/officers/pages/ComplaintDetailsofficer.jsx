import React, { useEffect, useState } from 'react'
import { FaArrowLeft, FaMapMarkerAlt, FaImage, FaUser, FaEnvelope, FaPhone } from 'react-icons/fa'
import { Link, useParams } from 'react-router-dom'
import { getSingleComplaintOfficerAPI } from '../../service/allAPI'


function ComplaintDetailsofficer() {

  const { id } = useParams()
  const [complaint, setComplaint] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getComplaintDetails()
  }, [id])

  const getComplaintDetails = async () => {
    try {
      const response = await getSingleComplaintOfficerAPI(id)
      setComplaint(response.data.complaint)
    } catch (error) {
      console.log(error)
      setError(
        error.response?.data?.message || 'Failed to fetch complaint details'
      )
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="text-center py-20">Loading complaint details...</div>
  }

  if (error || !complaint) {
    return (
      <div className="text-center py-20 text-red-600">
        {error || 'Complaint not found'}
      </div>
    )
  }

  return (
    <>
      <div className="min-h-screen bg-gray-50 px-5 py-12">

        <div className="max-w-5xl mx-auto">

          {/* Heading */}
          <div className="mb-10">
            <h1 className="text-4xl sm:text-5xl text-center font-semibold text-teal-900">
              Complaint Details
            </h1>
            <p className="text-gray-500 text-center text-lg mt-4">
              View complaint information and track its progress.
            </p>
          </div>
          {/* Citizen Details */}
          <section className="mb-10">

            <h2 className="text-3xl font-semibold text-teal-900 mb-6">
              Citizen Details
            </h2>

            <div className="bg-white border border-gray-200 rounded-3xl p-7 sm:p-9 shadow-sm">

              <div className="flex flex-col sm:flex-row items-center gap-5 mb-7">

                <div className="w-20 h-20 rounded-full bg-teal-100 flex items-center justify-center">
                  <FaUser className="text-3xl text-teal-700" />
                </div>

                <div className="text-center sm:text-left">
                  <h3 className="text-2xl font-semibold text-teal-900">
                    {complaint.userId?.username || 'Not available'}
                  </h3>

                  <p className="text-gray-500 mt-1">
                    Complaint Submitted By
                  </p>
                </div>

              </div>

              <div className="border-t border-gray-200 pt-6 grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Email */}
                <div className="flex items-center gap-4 bg-[#eff7f5] p-5 rounded-2xl">
                  <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center">
                    <FaEnvelope className="text-xl text-teal-700" />
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm text-gray-500">Email Address</p>
                    <p className="text-gray-800 font-medium break-all">
                      {complaint.userId?.email || 'Not available'}
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-center gap-4 bg-[#eff7f5] p-5 rounded-2xl">
                  <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center">
                    <FaPhone className="text-xl text-teal-700" />
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">Phone Number</p>
                    <p className="text-gray-800 font-medium">
                      {complaint.userId?.phone || 'Not available'}
                    </p>
                  </div>
                </div>

              </div>

            </div>

          </section>

          {/* Complaint Summary */}
          <div className="bg-[#eff7f5] rounded-3xl p-7 sm:p-9 mb-10">

            <div className="flex flex-wrap justify-between items-center gap-4">

              <div>
                <p className="text-gray-500 text-lg">Complaint ID</p>
                <h2 className="text-2xl sm:text-4xl text-teal-900 mt-2 break-all">
                  #{complaint._id}
                </h2>
              </div>

              <span className={`px-5 py-3 rounded-full font-medium ${complaint.status === 'Resolved'
                ? 'bg-green-100 text-green-700'
                : complaint.status === 'In Progress'
                  ? 'bg-blue-100 text-blue-700'
                  : 'bg-amber-100 text-amber-700'
                }`}>
                {complaint.status}
              </span>

            </div>

            <div className="border-t border-teal-200 my-7"></div>

            <h2 className="text-2xl sm:text-3xl text-teal-900">
              {complaint.title}
            </h2>

            <p className="text-gray-600 mt-4 text-lg">
              Category: {complaint.category}
            </p>

            <p className="text-gray-600 mt-3 text-lg">
              Submitted on: 	{new Date(complaint.createdAt).toLocaleDateString()}
            </p>

          </div>

          {/* Complaint Information */}
          <section className="mb-10">

            <h2 className="text-3xl font-semibold text-teal-900 mb-6">
              Complaint Information
            </h2>

            <div className="bg-white border border-gray-200 rounded-3xl p-7 sm:p-9 shadow-sm">

              {/* Location */}
              <div className="mb-8">

                <h3 className="text-lg text-gray-500 mb-3">
                  Location
                </h3>

                <div className="flex items-center gap-4 text-gray-700">
                  <FaMapMarkerAlt className="text-teal-700 text-2xl" />
                  <p className="text-lg">
                    {complaint.location} {complaint.landmark}
                  </p>
                </div>

              </div>

              {/* Description */}
              <div className="mb-8">

                <h3 className="text-lg text-gray-500 mb-3">
                  Description
                </h3>

                <p className="text-gray-600 text-lg leading-8">
                  {complaint.description}
                </p>

              </div>

              {/* Evidence */}
              <div>

                <h3 className="text-lg text-gray-500 items-center gap-2 mb-4 flex">
                  <FaImage className="text-xl text-teal-700" />
                  Attached Evidence
                </h3>

                <div className="w-full sm:w-72 h-44 bg-[#eff7f5] rounded-2xl overflow-hidden">

                  <img
                    src={complaint.picture?.replace(
                      "http://localhost:3000",
                      "https://civiccare-reactproject.onrender.com"
                    )}
                    alt="Complaint evidence"
                    className="w-full h-full object-cover"
                  />

                </div>

              </div>

            </div>

          </section>

          {/* Back Button */}
          <div className="flex justify-center">

            <Link
              to="/officer"
              className="inline-flex items-center justify-center gap-3 bg-teal-700 hover:bg-teal-800 text-white px-8 py-4 rounded-full text-lg transition"
            >
              <FaArrowLeft />
              Back to Dashboard
            </Link>

          </div>

        </div>

      </div>
    </>
  )
}

export default ComplaintDetailsofficer

