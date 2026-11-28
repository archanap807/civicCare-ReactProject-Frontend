import React, { useEffect, useState } from 'react'
import { FaClipboardList, FaClock, FaCheckCircle, } from 'react-icons/fa'

import OfficerHeader from '../components/OfficerHeader'
import AssignedComplaints from './AssignedComplaints'
import OfficerProfile from './OfficerProfile'
import OfficerSideBar from '../components/OfficerSidebar'
import { getAllOfficerComplaintAPI } from '../../service/allAPI'


function OfficerDashboard() {

  const [currentTab, setCurrentTab] = useState(0)
  const [complaints, setComplaints] = useState([])

  useEffect(() => {
    getComplaints()
  }, [])


  const getComplaints = async () => {
    try {
      const response = await getAllOfficerComplaintAPI()
      setComplaints(response.data.complaints || [])
    } catch (error) {
      console.log(error)
    }
  }

  const assignedCount = complaints.length

  const pendingCount = complaints.filter(
    item => item.status === 'Pending'
  ).length

  const resolvedCount = complaints.filter(
    item => item.status === 'Resolved'
  ).length

  return (
    <>
      <OfficerHeader />

      <div className="flex flex-col lg:flex-row">

        <OfficerSideBar
          currentTab={currentTab}
          setCurrentTab={setCurrentTab}
        />

        <div className="flex-1 min-w-0 p-5 md:p-8 bg-gray-50 min-h-screen">

          {/* Dashboard */}
          {currentTab === 0 && (
            <div>

              {/* Welcome Section */}
              <div className="mb-8">
                <h1 className="text-3xl text-center font-bold text-gray-800">
                  Officer Dashboard
                </h1>

                <p className="text-gray-500 text-center mt-2">
                  Welcome back! Here's an overview of your assigned complaints.
                </p>
              </div>

              {/* Statistics Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 mb-10">

                {/* Assigned Complaints */}
                <div className="bg-blue-600 text-white p-7 rounded-xl shadow-md min-h-[170px]">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-blue-100 text-sm">
                        Assigned Complaints
                      </p>
                      <h2 className="text-4xl font-bold mt-4">{assignedCount}</h2>
                    </div>
                    <FaClipboardList className="text-5xl text-blue-200" />
                  </div>
                </div>

                {/* Pending Complaints */}
                <div className="bg-amber-500 text-white p-7 rounded-xl shadow-md min-h-[170px]">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-amber-100 text-sm">
                        Pending Complaints
                      </p>
                      <h2 className="text-4xl font-bold mt-4">{pendingCount}</h2>
                    </div>
                    <FaClock className="text-5xl text-amber-100" />
                  </div>
                </div>

                {/* Resolved Complaints */}
                <div className="bg-green-600 text-white p-7 rounded-xl shadow-md min-h-[170px]">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-green-100 text-sm">
                        Resolved Complaints
                      </p>
                      <h2 className="text-4xl font-bold mt-4">{resolvedCount}</h2>
                    </div>
                    <FaCheckCircle className="text-5xl text-green-200" />
                  </div>
                </div>

              </div>



            </div>
          )}

          {/* Assigned Complaints */}
          {currentTab === 1 && <AssignedComplaints />}
          {/* Officer Profile */}
          {currentTab === 2 && <OfficerProfile />}

        </div>
      </div>
    </>
  )
}

export default OfficerDashboard
