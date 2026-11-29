
import React, { useEffect, useState } from 'react'
import { FaArrowLeft, FaMapMarkerAlt, FaImage, FaCheck, FaCircle } from 'react-icons/fa'
import { Link, useParams } from 'react-router-dom'
import { getSingleComplaintAdminAPI } from '../../service/allAPI'

function AdminViewDetails() {

  const { id } = useParams()
  const [complaint, setComplaint] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getComplaintDetails()
  }, [id])

  const getComplaintDetails = async () => {
    try {
      const result = await getSingleComplaintAdminAPI(id)

      if (result.status === 200) {
        setComplaint(result.data.complaint)
      }
    } catch (error) {
      console.log("Error fetching complaint:", error)
    } finally {
      setLoading(false)
    }
  }



  if (loading) {
    return <p className="text-center mt-10">Loading complaint details...</p>
  }

  if (!complaint) {
    return <p className="text-center mt-10">Complaint not found.</p>
  }
  const progressSteps = [
    {
      title: 'Complaint Submitted',
      completed: true,
      date: new Date(complaint.createdAt).toLocaleDateString('en-IN')
    },
    {
      title: 'In Progress',
      completed: complaint.status === 'In Progress' || complaint.status === 'Resolved'
    },
    {
      title: 'Complaint Resolved',
      completed: complaint.status === 'Resolved'
    },

  ]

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

          {/* Complaint Summary */}
          <div className="bg-[#eff7f5] rounded-3xl p-7 sm:p-9 mb-10">

            <div className="flex flex-wrap justify-between items-center gap-4">

              <div>
                <p className="text-gray-500 text-lg">Complaint ID</p>
                <h2 className="text-4xl text-teal-900 mt-2">
                  #{complaint._id}
                </h2>
              </div>

              <span className="bg-blue-100 text-blue-700 px-5 py-3 rounded-full font-medium">
                {complaint.status}
              </span>

            </div>

            <div className="border-t border-teal-200 my-7"></div>

            <h2 className="text-2xl sm:text-3xl text-teal-900">
              {complaint.title}
            </h2>

            <p className="text-gray-600 mt-4 text-lg">
              Category:{complaint.category}
            </p>

            <p className="text-gray-600 mt-3 text-lg">
              Submitted on: {new Date(complaint.createdAt).toLocaleDateString('en-IN')}
            </p>

          </div>

          {/* Complaint Information */}
          <section className="mb-10">

            <h2 className="text-3xl font-semibold text-teal-900 mb-6">
              Complaint Information
            </h2>

            <div className="bg-white border border-gray-200 rounded-3xl p-7 sm:p-9 shadow-sm">


              {/* Location */}
              <div className="mb-8 flex items-start gap-4 text-gray-700">
                <FaMapMarkerAlt className="text-teal-700 text-2xl" />
                <h3 className="text-lg  text-gray-500 mb-3">Location</h3>
                <div>
                  <p className="text-lg">{complaint.location}</p>
                  <p className="text-gray-600 text-lg">{complaint.landmark || 'not provided'}</p>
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

          {/* Complaint Progress */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-sm">

            {progressSteps.map((step, index) => (
              <div key={index} className="flex gap-4">

                <div className="flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step.completed ? 'bg-teal-700 text-white' : 'bg-gray-200 text-gray-400'}`}>
                    {step.completed ? <FaCheck /> : <FaCircle className="text-xs" />}
                  </div>

                  {index !== progressSteps.length - 1 && (
                    <div className={`w-1 h-14 ${step.completed ? 'bg-teal-600' : 'bg-gray-200'
                      }`}></div>
                  )}
                </div>

                <div className="pb-5">
                  <h3 className={`font-semibold ${step.completed ? 'text-teal-900' : 'text-gray-400'}`}>{step.title}</h3>

                  {step.date && (
                    <p className="text-sm text-gray-500 mt-1">{step.date}</p>
                  )}

                  {!step.completed && (
                    <p className="text-sm text-gray-400 mt-1">Awaiting update</p>
                  )}
                </div>

              </div>
            ))}

          </div>

          {/* Back Button */}
          <div className="flex justify-center">

            <Link
              to="/admin"
              className="inline-flex items-center justify-center gap-3 bg-teal-700 hover:bg-teal-800 text-white px-8 py-4 rounded-full text-lg transition"
            >
              <FaArrowLeft />
              Back to All Complaints
            </Link>

          </div>

        </div>

      </div>
    </>
  )
}

export default AdminViewDetails
