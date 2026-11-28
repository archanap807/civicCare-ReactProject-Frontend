import React, { useEffect, useState } from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSideBar from '../components/AdminSideBar'
import AllComplaints from './AllComplaints'
import ManageOfficiers from './ManageOfficiers'
import ManageCitizens from './ManageCitizens'
import { FaCheckCircle, FaClipboardList, FaClock, FaSpinner } from 'react-icons/fa'
import { useLocation } from 'react-router-dom'
import { getAllComplaintAPI } from '../../service/allAPI'

function AdminDashboard() {

  const location = useLocation()
  const [currentTab, setCurrentTab] = useState(location.state?.currentTab || 1)
  const [complaints, setComplaints] = useState([])

  useEffect(() => {
    if(currentTab === 1){
       getAllComplaints()
    }
   
  }, [currentTab])

  const getAllComplaints = async () => {
    try {
      const result = await getAllComplaintAPI()
      console.log("All complaints:", result.data);
      if (result.status === 200) {
        setComplaints(result.data.complaints)
      }

    } catch (error) {
      console.log("Error fetching complaints :", error);

    }
  }

  const totalComplaints = complaints.length

  const pendingComplaints = complaints.filter(item=>item.status==="Pending").length

  const inProgressComplaints = complaints.filter(item=>item.status==="In Progress").length

  const resolvedComplaints = complaints.filter(item=>item.status==="Resolved").length
  



  return (
    <>
      <AdminHeader />

      <div className="flex flex-col lg:flex-row">
        <AdminSideBar currentTab={currentTab} setCurrentTab={setCurrentTab}
        />

        <div className="flex-1 p-5">

          {/* Admin Dashboard */}
          {currentTab === 1 && (
            <div>
              <h1 className=" text-center text-3xl font-bold text-teal-900 mb-2">
                Admin Dashboard
              </h1>
              <p className="text-center text-gray-500 mb-8">
                Overview of citizen complaints
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">

                <div className="bg-rose-100 border-l-4 border-rose-400  text-white shadow-md rounded-xl p-8 min-h-[180px]">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-gray-500">Total Complaints</p>
                      <h2 className="text-3xl font-bold text-teal-900 mt-2">{totalComplaints}</h2>
                    </div>
                    <FaClipboardList className="text-4xl text-teal-600" />
                  </div>
                </div>

                <div className=" border-l-4 border-yellow-500 bg-amber-100 text-white shadow-md rounded-xl p-8 min-h-[180px]">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-gray-500">Pending</p>
                      <h2 className="text-3xl font-bold mt-2">{pendingComplaints}</h2>
                    </div>
                    <FaClock className="text-4xl text-yellow-500" />
                  </div>
                </div>

                <div className="border-l-4 border-blue-500 bg-blue-100 text-white shadow-md rounded-xl p-8 min-h-[180px]">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-gray-500">In Progress</p>
                      <h2 className="text-3xl font-bold mt-2">{inProgressComplaints}</h2>
                    </div>
                    <FaSpinner className="text-4xl text-blue-500" />
                  </div>
                </div>

                <div className="border-l-4 border-green-500 bg-green-300 text-white shadow-md rounded-xl p-8 min-h-[180px]">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-gray-500">Resolved</p>
                      <h2 className="text-3xl font-bold mt-2">{resolvedComplaints}</h2>
                    </div>
                    <FaCheckCircle className="text-4xl text-green-500" />
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* All Complaints */}
          {currentTab === 2 && <AllComplaints />}

          {/* Manage Officers */}
          {currentTab === 3 && <ManageOfficiers />}

          {/* Manage Citizens */}
          {currentTab === 4 && <ManageCitizens />}

        </div>
      </div>
    </>
  )
}

export default AdminDashboard