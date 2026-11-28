import React, { useState } from 'react'
import Profile from '../../citizen/pages/Profile'
import AdminHeader from '../components/AdminHeader'
import AdminSideBar from '../components/AdminSideBar'

function AdminProfile() {
  const [currentTab, setCurrentTab] = useState(5)

  return (
    <>
      <AdminHeader />

      <div className="flex flex-col lg:flex-row">
        <AdminSideBar
          currentTab={currentTab}
          setCurrentTab={setCurrentTab}
        />

        <div className="flex-1 min-w-0">
          <Profile header={<></>} />
        </div>
      </div>
    </>
  )
}

export default AdminProfile
