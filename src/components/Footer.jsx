import React from 'react'
import { FaEnvelope, FaFacebookF } from 'react-icons/fa'
import { FaInstagram, FaXTwitter } from 'react-icons/fa6'
import { Link } from 'react-router-dom'


function Footer() {
  return (
    <>
    <div className='w-full bg-teal-700 min-h-[250px]'>
      <div className='md:grid grid-cols-1 md:grid-cols-3  p-3 text-white'>
        {/* about us */}
        <div className='flex flex-col pt-5 items-center gap-4'>
          <h4 className='text-white font-bold'>About Us</h4>
          <p className='text-white max-w-md'>CivicCare is a public complaint management system
              that helps citizens report problems and track their
              complaints easily.</p>
        </div>
        {/* quick links */}
        <div className='flex flex-col pt-5 items-center gap-4'>
          <h4 className='text-white font-bold'>Quick Links</h4>
          <ul className="text-gray-300 text-sm space-y-2">
            <li><Link to="/" className="hover:text-teal-300 text-white">Home</Link></li>
            <li><Link to="/citizen/register-complaint" className="hover:text-teal-300 text-white">Register-Complaint</Link></li>
            <li><Link to="/citizen/my-complaint" className="hover:text-teal-300 text-white">My-Complaints</Link></li>
            <li><Link to="/contact" className="hover:text-teal-300 text-white">Contact</Link></li>
          </ul>
        </div>
        {/* follow us */}
        <div className='flex flex-col pt-5 items-center gap-4'>
          <h4 className='text-white font-bold'>Follow Us</h4>
           <p>Let us be social</p>
           <div className='flex  flex-row gap-4'>
              <FaFacebookF />
              <FaInstagram />
              <FaXTwitter />
              <FaEnvelope />
            </div>

        </div>
      </div>
    </div>
    
    </>
  )
}

export default Footer
