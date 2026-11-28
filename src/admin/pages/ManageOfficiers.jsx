
import React, { useEffect, useState } from 'react'
import { FaBan, FaSearch, FaCheck, FaTimes } from 'react-icons/fa'
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

import {
  getAllOfficersAPI,
  getOfficerRequestsAPI,
  approveOfficerRequestAPI,
  rejectOfficerRequestAPI,
  blockOfficerAPI
} from '../../service/allAPI'

function ManageOfficiers() {

  const [officers, setOfficers] = useState([])
  const [requests, setRequests] = useState([])
  const [searchKey, setSearchKey] = useState('')
  const [blockingId, setBlockingId] = useState(null)

  useEffect(() => {
    getAllOfficers()
    getOfficerRequests()
  }, [])

  // Get approved officers
  const getAllOfficers = async () => {
    try {
      const result = await getAllOfficersAPI()

      if (result.status === 200) {
        setOfficers(result.data.officers || [])
      }
    } catch (error) {
      console.log(error)
      toast.error('Failed to fetch officers')
    }
  }

  // Get pending officer requests
  const getOfficerRequests = async () => {
    try {
      const result = await getOfficerRequestsAPI()

      if (result.status === 200) {
        setRequests(result.data.requests || [])
      }
    } catch (error) {
      console.log(error)
      toast.error('Failed to fetch officer requests')
    }
  }

  // Approve officer request
  const handleApprove = async (id) => {
    try {
      const result = await approveOfficerRequestAPI(id)

      if (result.status === 200) {
        toast.success('Officer request approved successfully')
        getAllOfficers()
        getOfficerRequests()
      }
    } catch (error) {
      console.log(error)
      toast.error(error.response?.data?.message || 'Failed to approve request')
    }
  }

  // Reject officer request
  const handleReject = async (id) => {
    try {
      const result = await rejectOfficerRequestAPI(id)

      if (result.status === 200) {
        toast.success('Officer request rejected successfully')
        getOfficerRequests()
      }
    } catch (error) {
      console.log(error)
      toast.error(error.response?.data?.message || 'Failed to reject request')
    }
  }

  // Block officer
  const handleBlock = async (id) => {
    if (!window.confirm('Are you sure you want to block this officer?')) {
      return
    }

    try {
      setBlockingId(id)

      const result = await blockOfficerAPI(id)

      if (result.status === 200) {
        setOfficers(prev =>
          prev.map(item =>
            item._id === id
              ? { ...item, isBlocked: true }
              : item
          )
        )

        toast.success('Officer blocked successfully')
      }
    } catch (error) {
      console.log(error)
      toast.error(error.response?.data?.message || 'Failed to block officer')
    } finally {
      setBlockingId(null)
    }
  }

  // Combine pending requests and approved officers
  const allOfficers = [
    ...requests.map(item => ({ ...item, tableStatus: 'pending' })),
    ...officers.map(item => ({ ...item, tableStatus: 'approved' }))
  ].filter((item, index, array) =>
    index === array.findIndex(officer => officer._id === item._id)
  )

  // Search officers
  const filteredOfficers = allOfficers.filter((item) =>
    item.username?.toLowerCase().includes(searchKey.toLowerCase()) ||
    item.email?.toLowerCase().includes(searchKey.toLowerCase()) ||
    item.phone?.includes(searchKey) ||
    item.address?.toLowerCase().includes(searchKey.toLowerCase()) ||
    item.workplace?.toLowerCase().includes(searchKey.toLowerCase())
  )

  return (
    <div className="flex min-h-screen bg-gray-50">
      <ToastContainer position="top-right" autoClose={2500} />

      <div className="flex-1 p-5 md:p-8">

        {/* Heading */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-800">
            Manage Officers
          </h1>
          <p className="text-gray-500 mt-2">
            Manage and monitor all registered officers.
          </p>
        </div>

        {/* Officers Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">

          <div className="p-5 md:p-6 border-b flex flex-col md:flex-row justify-between gap-4">

            <div>
              <h2 className="text-xl font-semibold text-gray-800">
                All Officers
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                View requests and manage officers.
              </p>
            </div>

            {/* Search */}
            <div className="relative w-full md:w-72">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

              <input
                type="text"
                placeholder="Search officers..."
                value={searchKey}
                onChange={(e) => setSearchKey(e.target.value)}
                className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-2 outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[1100px]">

              <thead className="bg-gray-50 text-gray-600 text-sm">
                <tr>
                  <th className="p-5">Username</th>
                  <th className="p-5">Email</th>
                  <th className="p-5">Phone</th>
                  <th className="p-5">Address</th>
                  <th className="p-5">Workplace</th>
                  <th className="p-5">Request</th>
                  <th className="p-5 text-center">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100 text-sm">

                {filteredOfficers.length > 0 ? (
                  filteredOfficers.map((item) => (

                    <tr key={item._id} className="hover:bg-gray-50">

                      {/* Username */}
                      <td className="p-5">
                        <div className="flex items-center gap-3">
                          <div className="w-11 h-11 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
                            {item.username?.charAt(0).toUpperCase()}
                          </div>

                          <p className="font-semibold text-gray-800">
                            {item.username}
                          </p>
                        </div>
                      </td>

                      {/* Email */}
                      <td className="p-5 text-gray-600">
                        {item.email}
                      </td>

                      {/* Phone */}
                      <td className="p-5 text-gray-600">
                        {item.phone || 'Not provided'}
                      </td>

                      {/* Address */}
                      <td className="p-5 text-gray-600">
                        {item.address || 'Not provided'}
                      </td>

                      {/* Workplace */}
                      <td className="p-5 text-gray-600">
                        {item.workplace || 'Not provided'}
                      </td>

                      {/* Request */}
                      <td className="p-5">
                        {item.tableStatus === 'pending' ? (

                          <div className="flex gap-2">

                            <button
                              onClick={() => handleApprove(item._id)}
                              className="flex items-center gap-1 bg-green-100 text-green-700 hover:bg-green-600 hover:text-white px-3 py-2 rounded-lg transition"
                            >
                              <FaCheck />
                              Approve
                            </button>

                            <button
                              onClick={() => handleReject(item._id)}
                              className="flex items-center gap-1 bg-red-100 text-red-600 hover:bg-red-600 hover:text-white px-3 py-2 rounded-lg transition"
                            >
                              <FaTimes />
                              Reject
                            </button>

                          </div>

                        ) : (

                          <span className="bg-green-100 text-green-700 px-3 py-1.5 rounded-full text-xs font-medium">
                            Approved
                          </span>

                        )}
                      </td>

                      {/* Action */}
                      <td className="p-5 text-center">

                        {item.tableStatus === 'approved' && (

                          item.isBlocked ? (

                            <span className="bg-red-100 text-red-700 px-3 py-2 rounded-lg text-xs font-medium">
                              Blocked
                            </span>

                          ) : (

                            <button
                              type="button"
                              onClick={() => handleBlock(item._id)}
                              disabled={blockingId === item._id}
                              title="Block Officer"
                              className="inline-flex items-center justify-center gap-2 bg-red-100 text-red-600 hover:bg-red-600 hover:text-white p-3 rounded-lg transition disabled:opacity-50"
                            >
                              <FaBan />
                              {blockingId === item._id ? 'Blocking...' : 'Block'}
                            </button>

                          )

                        )}

                      </td>

                    </tr>

                  ))
                ) : (

                  <tr>
                    <td colSpan="7" className="p-6 text-center text-gray-500">
                      {searchKey
                        ? 'No matching officers found'
                        : 'No officer requests or approved officers found'}
                    </td>
                  </tr>

                )}

              </tbody>
            </table>
          </div>

          {/* Footer */}
          <div className="p-4 text-sm text-gray-500 border-t">
            Showing {filteredOfficers.length} records
          </div>

        </div>
      </div>
    </div>
  )
}

export default ManageOfficiers
