import React, { useEffect, useState } from 'react'
import {FaSearch,FaBan} from 'react-icons/fa'
import { blockCitizenAPI, getAllCitizensAPI } from '../../service/allAPI'
import { toast } from 'react-toastify'

function ManageCitizens() {

  const [citizen,setCitizen] = useState([])
  const [searchKey,setSearchKey] = useState('')

  useEffect(()=>{
    getAllCitizens()
  },[])

  const getAllCitizens = async()=>{
    try{
      const result = await getAllCitizensAPI()
      console.log(result.data);
      
      if(result.status===200){
        setCitizen(result.data.citizens)
      }
      console.log(result.data.citizens);
      
    }catch(error){
      console.log("Error fetching citizens:",error);
      
    }
  }

  const handleBlockCitizen  = async(id)=>{
    try{
      const result = await blockCitizenAPI(id)
      console.log(result);
      
      console.log(result.data);
      
      if(result.status === 200){
        setCitizen(prev=>prev.map(item => item._id === id ? {...item,isBlocked:true}:item))
      }
    }catch(error){
      console.log("Error blocking citizen:",error.response?.data || error);
      
    }
  }

  const confirmButtonCitizen = (id,username)=>{
    toast.info(<div>
      <p>Are you sure you want to block {username}?</p>

      <div className="flex gap-3 mt-3">
        <button onClick={() => {
            toast.dismiss()
            handleBlockCitizen(id)
          }}className="bg-red-500 text-white px-3 py-1 rounded">
          Yes, Block
        </button>

        <button onClick={() => toast.dismiss()}className="bg-gray-200 text-gray-700 px-3 py-1 rounded">
          Cancel
        </button>
      </div>
    </div>,
    {
      autoClose: false,
      closeOnClick: false
    })
  }


   const filteredCitizens = citizen.filter((item)=>item.username?.toLowerCase().includes(searchKey.toLowerCase()) || item.email?.toLowerCase().includes(searchKey.toLowerCase()) || item.phone?.includes(searchKey))


  return (
    <>

      <div className="flex min-h-screen bg-gray-50">

        <div className="flex-1 p-5 md:p-8">

          {/* Heading */}
          <div className="mb-8">
            <h1 className="text-3xl text-center font-bold text-gray-800">
              Manage Citizens
            </h1>
            <p className="text-center text-gray-500 mt-2">
              View and manage all registered citizens in CivicCare.
            </p>
          </div>

        
          {/* Citizens Table */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden">

            {/* Table Heading and Search */}
            <div className="p-5 border-b flex flex-col md:flex-row justify-between gap-4">

              <div>
                <h2 className="text-xl font-semibold text-gray-800">
                  Registered Citizens
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  List of all citizens registered in CivicCare.
                </p>
              </div>

              <div className="relative">
                <FaSearch className="absolute left-3 top-3.5 text-gray-400" />
                <input
                  type="text" value={searchKey}
                  onChange={(e)=>setSearchKey(e.target.value)}
                  placeholder="Search citizens..."
                  className="border border-gray-300 rounded-lg pl-10 pr-4 py-2.5 w-full md:w-64 outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

            </div>

            {/* Table */}
            <div className="overflow-x-auto">

              <table className="w-full text-left min-w-[750px]">

                <thead className="bg-gray-100 text-gray-600 text-sm">
                  <tr>
                    <th className="p-4">Citizen</th>
                    <th className="p-4">Email</th>
                    <th className="p-4">Phone</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-center">Actions</th>
                  </tr>
                </thead>

                <tbody>

                  {/* Citizen */}
                  {
                    filteredCitizens.length > 0 ?(filteredCitizens.map((item)=>(
                      <tr key={item._id} className="border-b hover:bg-gray-50">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center font-bold">
                          {item.username?.charAt(0).toUpperCase()}
                        </div>
                        <span className="font-medium text-gray-800">
                         {item.username}
                        </span>
                      </div>
                    </td>

                    <td className="p-4 text-gray-600">{item.email}</td>
                    <td className="p-4 text-gray-600">{item.phone || 'Not provided'}</td>

                    <td className="p-4">
                      <span  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          item.isBlocked
                            ? 'bg-red-100 text-red-700'
                            : 'bg-green-100 text-green-700'
                        }`} >
                        {item.isBlocked ? 'Blocked' : 'Active'}

                      </span>
                    </td>

                    <td className="p-4">
                      <div className="flex justify-center gap-4">
                        <button type="button" onClick={()=>confirmButtonCitizen(item._id,item.username)} disabled={item.isBlocked} className="text-red-500 hover:text-red-700 disabled:opacity-40 disabled:cursor-not-allowed" title={item.isBlocked?"Already Blocked":"Block Citizen"}>
                          <FaBan />
                        </button>
                      </div>
                    </td>
                  </tr>
                    ))):(
                      <tr>
                        <td colSpan="5" className='p-6 text-center text-gray-500'>{searchKey ? 'No matching citizens found' : 'No citizens registered yet'}

                        </td>
                      </tr>
                    )
                  }

                  

                </tbody>

              </table>

            </div>

            {/* Footer */}
            <div className="p-4 text-sm text-gray-500 border-t">
              Showing {filteredCitizens.length} citizens
            </div>

          </div>

        </div>

      </div>
      
    </>
  )
}

export default ManageCitizens
