import React from 'react'
import {FaHome,FaClipboardList,FaClock,FaCheckCircle,FaUser} from 'react-icons/fa'

function OfficerSideBar({ currentTab, setCurrentTab }) {

  return (
    <div className="w-full lg:w-64 min-h-screen bg-teal-900 text-white p-5">

      <h2 className="text-2xl font-bold mb-2">Officer Panel</h2>

      <p className="text-teal-200 text-sm mb-8">
        Manage your assigned complaints
      </p>

      <div className="space-y-3">

        {/* Dashboard */}
        <div
          onClick={() => setCurrentTab(0)}
          className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer ${
            currentTab === 0 ? 'bg-teal-600' : 'hover:bg-teal-800'
          }`}
        >
          <FaHome className="text-lg" />
          Dashboard
        </div>

        {/* Assigned Complaints */}
        <div
          onClick={() => setCurrentTab(1)}
          className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer ${
            currentTab === 1 ? 'bg-teal-600' : 'hover:bg-teal-800'
          }`}
        >
          <FaClipboardList className="text-lg" />
          Assigned Complaints
        </div>

        {/* My Profile */}
        <div
          onClick={() => setCurrentTab(2)}
          className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer ${
            currentTab === 4 ? 'bg-teal-600' : 'hover:bg-teal-800'
          }`}
        >
          <FaUser className="text-lg" />
          My Profile
        </div>

      </div>

    </div>
  )
}

export default OfficerSideBar
