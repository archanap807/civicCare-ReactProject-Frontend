
import React, { useEffect, useState } from 'react'
import { FaMapMarkerAlt, FaEye, FaSearch } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import {
  getAllOfficerComplaintAPI,
  updateOfficerComplaintStatusAPI
} from '../../service/allAPI'
import { toast, ToastContainer } from 'react-toastify'

function AssignedComplaints() {

  const [complaints, setComplaints] = useState([])
  const [searchKey, setSearchKey] = useState('')
  const [loading, setLoading] = useState(true)
  const [selectedStatuses, setSelectedStatuses] = useState({})
  const [updatingId, setUpdatingId] = useState(null)

  useEffect(() => {
    getAllComplaints()
  }, [])

  // Get all complaints
  const getAllComplaints = async () => {
    try {
      const response = await getAllOfficerComplaintAPI()
      setComplaints(response.data.complaints)
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  // Update complaint status
const handleStatusUpdate = async (id) => {
  const status = selectedStatuses[id]

  if (!status) {
    toast.warning('Please select a status')
    return
  }

  try {
    setUpdatingId(id)

    const result = await updateOfficerComplaintStatusAPI(id, status)

    if (result.status === 200) {
      setComplaints(prev =>
        prev.map(item =>
          item._id === id
            ? { ...item, status: result.data.complaint.status }
            : item
        )
      )

      setSelectedStatuses(prev => {
        const updated = { ...prev }
        delete updated[id]
        return updated
      })

      toast.success('Complaint status updated successfully!')
    }

  } catch (error) {
    console.log(error)
    toast.error(
      error.response?.data?.message || 'Failed to update complaint status'
    )
  } finally {
    setUpdatingId(null)
  }
}

  // Search complaints
  const filteredComplaints = complaints.filter((item) =>
    item.title?.toLowerCase().includes(searchKey.toLowerCase()) ||
    item.category?.toLowerCase().includes(searchKey.toLowerCase()) ||
    item.location?.toLowerCase().includes(searchKey.toLowerCase())
  )

  return (
    <div className="w-full p-3 md:p-6">

      {/* Heading */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-teal-900">
          Assigned Complaints
        </h1>

        <p className="text-gray-500 mt-2">
          View and monitor all complaints assigned to you.
        </p>
      </div>

      {/* Complaints Table */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">

        {/* Table Header */}
        <div className="p-5 border-b flex flex-col sm:flex-row justify-between gap-3">

          <div>
            <h2 className="text-xl font-semibold text-gray-800">
              All Complaints
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Complaints submitted by citizens
            </p>
          </div>

          {/* Search */}
          <div className="flex items-center border rounded-lg px-3 py-2">
            <FaSearch className="text-gray-400 mr-2" />

            <input
              value={searchKey}
              onChange={(e) => setSearchKey(e.target.value)}
              type="text"
              placeholder="Search complaints..."
              className="outline-none text-sm w-full"
            />
          </div>

        </div>

        {/* Table */}
        <div className="overflow-x-auto">

          <table className="w-full text-left min-w-[1000px]">

            <thead className="bg-gray-100 text-gray-600 text-sm">
              <tr>
                <th className="p-4">Complaint ID</th>
                <th className="p-4">Category</th>
                <th className="p-4">Location, Landmark</th>
                <th className="p-4">Date</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-center">View</th>
                <th className="p-4 text-center">Update Status</th>
              </tr>
            </thead>

            <tbody className="text-gray-700">

              {loading ? (

                <tr>
                  <td colSpan="7" className="text-center p-6">
                    Loading Complaints...
                  </td>
                </tr>

              ) : filteredComplaints.length > 0 ? (

                filteredComplaints.map((item) => (

                  <tr key={item._id} className="border-b hover:bg-gray-50">

                    {/* Complaint ID */}
                    <td className="p-4 font-medium">
                      {item._id.slice(-6)}
                    </td>

                    {/* Category */}
                    <td className="p-4">
                      {item.category}
                    </td>

                    {/* Location */}
                    <td className="p-4">
                      <span className="flex items-center gap-2">
                        <FaMapMarkerAlt className="text-teal-600" />
                        {item.location}
                      </span>
                    </td>

                    {/* Date */}
                    <td className="p-4 whitespace-nowrap">
                      {new Date(item.createdAt).toLocaleDateString('en-IN')}
                    </td>

                    {/* Status Dropdown */}
                    <td className="p-4">

                      <select
                        value={selectedStatuses[item._id] ?? item.status}
                        onChange={(e) =>
                          setSelectedStatuses(prev => ({
                            ...prev,
                            [item._id]: e.target.value
                          }))
                        }
                        className="border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-teal-500"
                      >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Resolved">Resolved</option>
                      </select>

                    </td>

                    {/* View Complaint Details */}
                    <td className="p-4 text-center">

                      <Link
                        to={`/officer/complaint/${item._id}`}
                        className="inline-flex text-teal-700 hover:text-teal-900 text-lg"
                        title="View Complaint"
                      >
                        <FaEye />
                      </Link>

                    </td>

                    {/* Update Status */}
                    <td className="p-4 text-center">

                      <button
                        onClick={() => handleStatusUpdate(item._id)}
                        disabled={
                          updatingId === item._id ||
                          (selectedStatuses[item._id] ?? item.status) === item.status
                        }
                        className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition"
                      >
                        {updatingId === item._id
                          ? 'Updating...'
                          : 'Update'}
                      </button>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>
                  <td colSpan="7" className="text-center p-6 text-gray-500">
                    No complaints found.
                  </td>
                </tr>

              )}

            </tbody>

          </table>

        </div>

        {/* Footer */}
        <div className="p-4 text-sm text-gray-500 border-t">
          Showing {filteredComplaints.length} records
        </div>

      </div>
      <ToastContainer position="top-center" autoClose={3000} />

    </div>
  )
}

export default AssignedComplaints
