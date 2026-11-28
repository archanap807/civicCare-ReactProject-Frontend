
import React from 'react'
import {
  FaClipboardList,
  FaUsers,
  FaUserTie,
  FaUser,
  FaSignOutAlt,
  FaHome
} from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'

function AdminSideBar({ currentTab, setCurrentTab }) {

  const navigate = useNavigate()

  const handleTabClick = (tab) => {
    setCurrentTab(tab)
    navigate('/admin', { state: { currentTab: tab } })
  }

  return (
    <div className="w-full lg:w-64 min-h-screen bg-teal-900 text-white p-6">

      <h2 className="text-2xl font-bold mb-10">Admin Panel</h2>

      <div className="space-y-4">

        {/* Admin Dashboard */}
        <div
          onClick={() => handleTabClick(1)}
          className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer ${
            currentTab === 1 ? 'bg-teal-700' : 'hover:bg-teal-800'
          }`}
        >
          <FaHome /> Admin Dashboard
        </div>

        {/* All Complaints */}
        <div
          onClick={() => handleTabClick(2)}
          className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer ${
            currentTab === 2 ? 'bg-teal-700' : 'hover:bg-teal-800'
          }`}
        >
          <FaClipboardList /> All Complaints
        </div>

        {/* Manage Officers */}
        <div
          onClick={() => handleTabClick(3)}
          className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer ${
            currentTab === 3 ? 'bg-teal-700' : 'hover:bg-teal-800'
          }`}
        >
          <FaUserTie /> Manage Officers
        </div>

        {/* Manage Citizens */}
        <div
          onClick={() => handleTabClick(4)}
          className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer ${
            currentTab === 4 ? 'bg-teal-700' : 'hover:bg-teal-800'
          }`}
        >
          <FaUsers /> Manage Citizens
        </div>

        {/* My Profile */}
        <div
          onClick={() => navigate('/admin/profile')}
          className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer ${
            currentTab === 5 ? 'bg-teal-700' : 'hover:bg-teal-800'
          }`}
        >
          <FaUser /> My Profile
        </div>

        {/* Logout */}
        <div
          onClick={() => {
            sessionStorage.removeItem('token')
            navigate('/login', { replace: true })
          }}
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-teal-800 cursor-pointer"
        >
          <FaSignOutAlt /> Logout
        </div>

      </div>
    </div>
  )
}

export default AdminSideBar
