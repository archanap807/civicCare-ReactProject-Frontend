import React, { useEffect, useState } from 'react'
import CitizenHeader from '../components/CitizenHeader'
import { FaTachometerAlt, FaFileAlt, FaPlusCircle, FaUser, FaSearch, FaArrowRight } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import {getMyComplaintAPI } from '../../service/allAPI'


function MyComplaints() {

  const [search, setSearch] = useState('')
  const [complaints, setComplaints] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeFilter, setActiveFilter] = useState('All')

  // fetch complaints  from backend
  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        const result = await getMyComplaintAPI()
        if (result.data.success) {
          setComplaints(result.data.complaints)
        }
      } catch (error) {
        console.log('Failed to fetch complaints:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchComplaints()
  }, [])
  const total = complaints.length
  const pending = complaints.filter(item => item.status === 'Pending').length
  const inProgress = complaints.filter(item => item.status === 'In Progress').length
  const resolved = complaints.filter(item => item.status === 'Resolved').length

  const filteredComplaints = complaints.filter(item => {
    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase()) ||
      item.location.toLowerCase().includes(search.toLowerCase())

    const matchesStatus =
      activeFilter === 'All' || item.status === activeFilter

    return matchesSearch && matchesStatus
  })

  return (
    <>
      <CitizenHeader />
      <div className="min-h-screen bg-gray-50">
        <div className="flex flex-col lg:flex-row">
          {/* Sidebar */}
          <aside className="w-full lg:w-1/4 lg:min-h-screen bg-[#f0f7f6] p-6 lg:p-8">
            <h2 className="text-3xl font-serif font-semibold text-teal-900 mb-10">Dashboard</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 rounded-xl text-teal-600 hover:bg-white cursor-pointer">
                <FaTachometerAlt />
                <span className="font-serif text-lg">Overview</span>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-xl text-teal-600 hover:bg-white cursor-pointer">
                <FaPlusCircle />
                <Link to={'/citizen/register-complaint'} className="font-serif text-lg">New Complaint</Link>
              </div>

              <Link to={'/citizen/profile'} className="flex items-center gap-4 p-4 rounded-xl text-teal-600 hover:bg-white cursor-pointer">
                <FaUser />
                <span className="font-serif text-lg">My Profile</span>
              </Link>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1 p-5 sm:p-8 lg:p-12">
            {/* Heading */}
            <div className="mb-10">
              <h1 className="text-4xl sm:text-5xl font-serif font-semibold text-center text-teal-900">My Complaints</h1>
              <p className="text-gray-500 text-center text-lg mt-4">View and track your submitted complaints.</p>
            </div>
            {/* Statistics */}
            <div className="grid grid-cols-2 gap-4 sm:gap-6 mb-12">
              <div className="bg-blue-50 rounded-3xl p-5 sm:p-7">
                <h3 className="text-blue-700 font-serif text-xl sm:text-2xl">Total</h3>
                <p className="text-blue-700 text-5xl sm:text-6xl font-serif mt-5">{total}</p>
              </div>

              <div className="bg-amber-100 rounded-3xl p-5 sm:p-7">
                <h3 className="text-amber-800 font-serif text-xl sm:text-2xl">Pending</h3>
                <p className="text-amber-800 text-5xl sm:text-6xl font-serif mt-5">{pending}</p>
              </div>

              <div className="bg-sky-100 rounded-3xl p-5 sm:p-7">
                <h3 className="text-sky-800 font-serif text-xl sm:text-2xl">In Progress</h3>
                <p className="text-sky-800 text-5xl sm:text-6xl font-serif mt-5">{inProgress}</p>
              </div>

              <div className="bg-emerald-100 rounded-3xl p-5 sm:p-7">
                <h3 className="text-emerald-800 font-serif text-xl sm:text-2xl">Resolved</h3>
                <p className="text-emerald-800 text-5xl sm:text-6xl font-serif mt-5">{resolved}</p>
              </div>
            </div>

            {/* Recent Complaints */}
            <section>
              <h2 className="text-3xl sm:text-4xl font-serif text-teal-900 mb-7">Recent Complaints</h2>
              {/* Search */}
              <div className="relative mb-7">
                <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input value={search} onChange={(e)=>setSearch(e.target.value)} type="text" placeholder="Search complaints..." className="w-full border-2 border-gray-200 rounded-full py-4 pl-14 pr-5 outline-none focus:border-teal-600" />
              </div>
              {/* Filter Buttons */}
              <div className="flex flex-wrap gap-3 mb-8">
                {
                  ['All', 'Pending', 'In Progress', 'Resolved'].map(status => (
                    <button key={status} onClick={() => setActiveFilter(status)} className={`px-6 py-3 rounded-full ${activeFilter === status ? `bg-teal-700 text-white` : `bg-slate-100 text-slate-600 hover:bg-teal-700 hover:text-white`}`}>
                      {status}
                    </button>
                  ))
                }
              </div>

              {loading ? (
                <p className="text-center text-gray-500">Loading complaints...</p>
              ) : filteredComplaints.length > 0 ? (filteredComplaints.map((complaint) => (
                  <div key={complaint._id} className="border-2 border-slate-200 rounded-3xl p-5 sm:p-7 mb-5 bg-white hover:border-teal-200 transition">
                    <div className="flex flex-wrap justify-between items-center gap-3">
                      <h3 className="text-xl sm:text-2xl font-serif text-teal-900">{complaint.title}</h3>
                      <span className={`px-4 py-2 rounded-full text-sm ${complaint.status === 'Resolved'? 'bg-emerald-100 text-emerald-800': complaint.status === 'In Progress'? 'bg-blue-100 text-blue-700': 'bg-amber-100 text-amber-800'}`}>{complaint.status}
                      </span>
                    </div>

                    <p className="text-gray-500 mt-3">Complaint ID: {complaint._id}</p>

                    <p className="text-gray-500 mt-5">{complaint.category}
                      <span className="mx-2">·</span>
                      {new Date(complaint.createdAt).toLocaleDateString('en-IN')}
                    </p>

                    <p className="text-gray-500 mt-2">{complaint.location}</p>

                    <Link to={`/citizen/complaint/${complaint._id}`}>
                      <button className="flex items-center gap-2 text-teal-700 mt-6 font-serif text-lg">
                        View Details <FaArrowRight />
                      </button>
                    </Link>
                  </div>
                ))
              ) : (
                <p className="text-center text-gray-500 py-8">No complaints found.</p>
              )}
            </section>

            {/* Register Complaint Button */}
            <Link to={'/citizen/register-complaint'}><button className="w-full mt-8 flex items-center justify-center gap-3 bg-teal-700 hover:bg-teal-800 text-white rounded-2xl py-5 text-lg sm:text-xl font-serif transition"><FaPlusCircle />Register New Complaint</button></Link>
          </div>
        </div>
      </div>
    </>
  )
}

export default MyComplaints
