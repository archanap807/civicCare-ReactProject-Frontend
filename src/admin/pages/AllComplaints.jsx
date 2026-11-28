import React, { useEffect, useState } from 'react'
import { FaEye } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { getAllComplaintAPI } from '../../service/allAPI'


function AllComplaints() {

  const [ complaints,setComplaints] = useState([])

  useEffect(()=>{
    getAllComplaints()
  },[])

  const getAllComplaints = async()=>{
    try{
      const result = await getAllComplaintAPI()
    if(result.status===200){
      setComplaints(result.data.complaints)
    }
    }catch(error){
      console.log("Error fetching complaints:",error);
      
    }
    
  }

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Pending':
        return 'bg-yellow-100 text-yellow-700'
      case 'In Progress':
        return 'bg-blue-100 text-blue-700'
      case 'Resolved':
        return 'bg-green-100 text-green-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <div className="w-full p-3 md:p-6">
      {/* Heading */}
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-teal-900">All Complaints</h1>
        <p className="text-gray-500 mt-2">Manage and monitor citizen complaints</p>
      </div>
      {/* Complaints Table */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="p-5 border-b">
          <h2 className="text-xl font-semibold text-teal-900">Recent Complaints</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-left">
            <thead className="bg-teal-50 text-teal-900">
              <tr>
                <th className="p-4">Complaint ID</th>
                <th className="p-4">Citizen</th>
                <th className="p-4">Category</th>
                <th className="p-4">Location</th>
                <th className="p-4">Date</th>
                <th className="p-4">Status</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>
            <tbody className="text-gray-600">
             {
              complaints.length>0 ? complaints.map((item)=>(
                 <tr key={item._id} className="border-b hover:bg-gray-50">
                <td className="p-4">{item._id.slice(-6)}</td>
                <td className="p-4">{item.userId?.username}</td>
                <td className="p-4">{item.category}</td>
                <td className="p-4">{item.location}</td>
                <td className="p-4">{new Date(item.createdAt).toLocaleDateString('en-IN')}</td>
                <td className="p-4">
                  <span className={`px-3 py-1 rounded-full text-sm ${getStatusStyle(item.status)}`}>{item.status}</span>
                </td>
                <td className="p-4">
                  <Link to={`/admin/complaint/${item._id}`} className="bg-teal-700 text-white px-3 py-2 rounded-lg flex items-center gap-2">
                    <FaEye /> View
                  </Link>
                </td>
              </tr>
              )):
              <tr>
                  <td colSpan="7" className="text-center p-6">
                    No complaints found
                  </td>
                </tr>
             }
              
            </tbody>
          </table>
        </div>
      </div>

    </div>
  )
}

export default AllComplaints
