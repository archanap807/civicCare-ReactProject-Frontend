
import React from 'react'
import CitizenHeader from '../citizen/components/CitizenHeader'
import { FaClipboardList, FaClock, FaShieldAlt, FaQuoteLeft } from 'react-icons/fa'
import { Link } from 'react-router-dom'


function Home() {
  return (
    <>
      <CitizenHeader />

      {/* Hero Section */}
      <section
        className="min-h-[550px] flex items-center justify-center text-center px-5 bg-cover bg-center"
        style={{
          backgroundImage: "linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url('https://images.unsplash.com/photo-1519501025264-65ba15a82390?q=80&w=1920')"
        }}
      >
        <div className="max-w-3xl text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Welcome to <span className="text-teal-400">CivicCare</span>
          </h1>

          <p className="text-lg md:text-xl leading-relaxed mb-8">
            Your Voice, Our Responsibility. Together, let's build
            a better community by making every concern heard
            and every issue addressed.
          </p>

          <Link to={'/citizen/register-complaint'}>
            <button className="bg-teal-600 hover:bg-teal-700 px-8 py-3 rounded-lg font-semibold text-white transition">
              Register a Complaint
            </button>
          </Link>
        </div>
      </section>


      {/* About Us */}
      <section className="py-20 px-5 md:px-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

          <div>
            <p className="text-teal-600 font-semibold uppercase tracking-widest mb-3">
              Who We Are
            </p>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
              About <span className="text-teal-600">CivicCare</span>
            </h2>

            <p className="text-gray-600 leading-8 mb-5">
              CivicCare is a Public Complaint Management System
              that connects citizens with authorities through
              a simple and transparent platform.
            </p>

            <p className="text-gray-600 leading-8">
              From damaged roads and waste management to water
              supply and streetlight issues, CivicCare helps
              citizens report public concerns and stay updated
              on their resolution.
            </p>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=1000"
              alt="Community"
              className="w-full h-80 object-cover rounded-2xl shadow-lg"
            />
          </div>

        </div>
      </section>


      {/* Why Choose Us */}
      <section className="bg-gray-50 py-20 px-5 md:px-16">

        <div className="max-w-6xl mx-auto">

          <div className="text-center mb-14">
            <p className="text-teal-600 font-semibold uppercase tracking-widest mb-3">
              Our Advantages
            </p>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
              Why Choose Our System?
            </h2>

            <p className="text-gray-500 mt-4">
              Making public complaint management easier, faster and more transparent.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">

            <div className="bg-white p-9 rounded-2xl shadow-sm hover:shadow-xl transition text-center">
              <div className="w-16 h-16 bg-teal-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <FaClipboardList className="text-teal-600 text-3xl" />
              </div>

              <h3 className="text-xl font-bold mb-4 text-gray-800">
                Easy Registration
              </h3>

              <p className="text-gray-500 leading-7">
                Report public issues easily through our simple
                and user-friendly complaint registration system.
              </p>
            </div>

            <div className="bg-white p-9 rounded-2xl shadow-sm hover:shadow-xl transition text-center">
              <div className="w-16 h-16 bg-teal-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <FaClock className="text-teal-600 text-3xl" />
              </div>

              <h3 className="text-xl font-bold mb-4 text-gray-800">
                Complaint Tracking
              </h3>

              <p className="text-gray-500 leading-7">
                Stay informed about your complaints and
                follow their progress through status updates.
              </p>
            </div>

            <div className="bg-white p-9 rounded-2xl shadow-sm hover:shadow-xl transition text-center">
              <div className="w-16 h-16 bg-teal-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <FaShieldAlt className="text-teal-600 text-3xl" />
              </div>

              <h3 className="text-xl font-bold mb-4 text-gray-800">
                Transparency
              </h3>

              <p className="text-gray-500 leading-7">
                Encouraging accountability and better communication
                between citizens and authorities.
              </p>
            </div>

          </div>
        </div>
      </section>


      {/* Testimonials */}
      <section className="py-20 px-5 md:px-16">

        <div className="max-w-6xl mx-auto">

          <div className="text-center mb-14">
            <p className="text-teal-600 font-semibold uppercase tracking-widest mb-3">
              Testimonials
            </p>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
              What Citizens Say
            </h2>

            <p className="text-gray-500 mt-4">
              Experiences and feedback from our community.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {[1, 2, 3].map((item) => (
              <div key={item} className="bg-gray-50 p-8 rounded-2xl border border-gray-100">

                <FaQuoteLeft className="text-teal-600 text-3xl mb-6" />

                <p className="text-gray-600 leading-8 mb-7">
                  CivicCare makes reporting public issues simple
                  and convenient. It is wonderful to have a
                  platform where our concerns can be heard.
                </p>

                <div className="border-t pt-5">
                  <h4 className="font-bold text-gray-800">
                    {item === 1 ? "A Happy Citizen" : item === 2 ? "Community Member" : "Local Resident"}
                  </h4>

                  <p className="text-sm text-gray-500 mt-1">
                    CivicCare User
                  </p>
                </div>

              </div>
            ))}

          </div>
        </div>
      </section>
    </>
  )
}

export default Home

