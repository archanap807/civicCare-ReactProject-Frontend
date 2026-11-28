import { Route, Routes } from 'react-router-dom'
import './App.css'

import Auth from './pages/Auth'
import Preloader from './components/Preloader'
import Footer from './components/Footer'
import Home from './pages/Home'



// admin
import AdminDashboard from './admin/pages/AdminDashboard'
import AdminProfile from './admin/pages/AdminProfile'
import AdminViewDetails from './admin/pages/AdminViewDetails'


// citizen
import ComplaintDetails from './citizen/pages/ComplaintDetails'
import ComplaintRegister from './citizen/pages/ComplaintRegister'
import Contact from './citizen/pages/Contact'
import MyComplaints from './citizen/pages/MyComplaints'
import Profile from './citizen/pages/Profile'
 

// officer
import OfficerDashboard from './officers/pages/OfficerDashboard'
import OfficerProfile from './officers/pages/OfficerProfile'
import ComplaintDetailsofficer from './officers/pages/ComplaintDetailsofficer'

import PageNotFound from './pages/PageNotFound'
import { useState } from 'react'
import ProtectedRoute from './components/ProtectedRoute'
import OfficerRegisteration from './officers/pages/OfficerRegisteration'




function App() {

    const [isLoading,setIsLoading] = useState(true)

    setTimeout(()=>{
      setIsLoading(false)
    },5000)

  return (
    <>
     <Routes>


      <Route path='/' element={isLoading?<Preloader/>:<Home/>}/>
      <Route path='/contact' element={<Contact/>}/>
      <Route path='/login' element={<Auth/>}/>
      <Route path='/register'element={<Auth insideRegister/>}/>
      <Route path='/officer-register'element={<OfficerRegisteration/>}/>


      <Route element={<ProtectedRoute/>}>
      {/* admin */}
      <Route path='/admin' element={<AdminDashboard/>}/>
      <Route path='/admin/profile' element={<AdminProfile/>}/>
     <Route path='/admin/complaint/:id' element={<AdminViewDetails />} />
      

      {/* citizen */}
      <Route path='/citizen/register-complaint' element={<ComplaintRegister/>}/>
      <Route path='/citizen/complaint/:id' element={<ComplaintDetails/>}/>
      <Route path='/citizen/my-complaint' element={<MyComplaints/>}/>
      <Route path='/citizen/profile' element={<Profile/>}/>

      {/* officer */}
      <Route path='/officer' element={<OfficerDashboard/>}/>
      <Route path='/officer/profile/:id' element={<OfficerProfile/>}/>
      <Route path='/officer/complaint/:id' element={<ComplaintDetailsofficer />} />

      </Route>
      <Route path='/*' element={<PageNotFound/>}/>

     </Routes>
     <Footer/>
    </>
  )
}

export default App
