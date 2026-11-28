
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaEye, FaEyeSlash, FaUser } from 'react-icons/fa'
import CitizenHeader from '../citizen/components/CitizenHeader'
import { ToastContainer, toast } from 'react-toastify';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { loginAPI, registerAPI } from '../service/allAPI';


function Auth({ insideRegister }) {

  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const formik = useFormik({
    initialValues: {
      username: "",
      email: "",
      password: ""
    },
    validationSchema: Yup.object({
      username: insideRegister ? Yup.string().min(3, "Must be atleast 3 characters").required("Required") : Yup.string(),
      email: Yup.string().email("Invalid email").required("Required"),
      password: Yup.string().required("Required")
    }),

    onSubmit: async (values, { resetForm }) => {
      if (insideRegister) {
        await handleRegister(values)
      } else {
        await handleLogin(values)
      }

      resetForm()
    }
  })

  const handleLogin = async (userData) => {
    try {
      const result = await loginAPI({
        email: userData.email,
        password: userData.password
      })

      if (result.status === 200) {
        toast.success("Successfully logged in!")
        sessionStorage.setItem("token", result.data.token)
        sessionStorage.setItem("user", JSON.stringify(result.data.user))

        setTimeout(() => {
          if (result.data.user.role === "admin") navigate('/admin')
          else if (result.data.user.role === "officer") navigate('/officer')
          else navigate('/')
        }, 1500)

        return true
      }
    } catch (error) {
      const message = error.response?.data?.message
      if (error.response?.status === 403) {
        toast.error("Login failed! Your account has been restricted.")
      } else {
        toast.error(message || "Login failed. Please try again.")
      }
      return false
    }
  }


  const handleRegister = async (userData) => {
    try {
      const result = await registerAPI(userData)
      console.log(result);
      if (result.status == 201) {
        toast.success("successfully Registered...Please login...")
        setTimeout(() => {
          navigate('/login')
        }, 1500)
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data || "Registration failed")
    }
  }


  return (
    <div className="min-h-screen bg-[#e5f3f0]">
      <CitizenHeader />
      <div className="max-w-5xl mx-auto px-5 py-8">

        {/* Banner Image */}
        <div className="h-48 md:h-64 w-full rounded-3xl overflow-hidden mb-7">
          <img
            src="https://img.magnific.com/free-photo/clean-road-city-rapid-city-traffic_1127-3446.jpg?semt=ais_hybrid&w=740&q=80"
            alt="Road"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Auth Card */}
        <div className="w-full bg-white rounded-3xl shadow-sm px-6 sm:px-10 md:px-12 py-10">

          {/* User Icon */}
          <div className="flex justify-center mb-5">
            <div className="w-24 h-24 rounded-full bg-[#e0f4ef] flex justify-center items-center">
              <FaUser className="text-4xl text-teal-700" />
            </div>
          </div>

          {/* Heading */}
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-serif text-[#245b53] mb-4">
              {insideRegister ? 'Create Account!' : 'Welcome Back!'}
            </h1>
            <p className="text-gray-500 text-lg md:text-xl font-serif">
              {insideRegister
                ? 'Join CivicCare and make your community better'
                : 'Login to access your citizen account'}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={formik.handleSubmit} className="space-y-7">

            {/* Username */}
            {insideRegister && (
              <div>
                <label className="block text-gray-700 text-lg mb-2">Username</label>
                <input
                  name='username'
                  value={formik.values.username}
                  onChange={formik.handleChange}
                  type="text"
                  placeholder="Enter your username"
                  className="w-full px-3 py-4 border-b border-gray-300 outline-none focus:border-teal-700 text-gray-700 text-lg"
                />
                <div className='mb-5 text-yellow-400'>{formik.errors.username}</div>
              </div>
            )}

            {/* Email */}
            <div>
              <label className="block text-gray-700 text-lg mb-2">Email</label>
              <input
                name='email'
                value={formik.values.email}
                onChange={formik.handleChange}
                type="email"
                placeholder="Enter your email address"
                className="w-full px-3 py-4 border-b border-gray-300 outline-none focus:border-teal-700 text-gray-700 text-lg"
              />
              <div className='mb-5 text-yellow-400'>{formik.errors.email}</div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-gray-700 text-lg mb-2">Password</label>
              <div className="flex items-center border-b border-gray-300 focus-within:border-teal-700">
                <input
                  name='password'
                  value={formik.values.password}
                  onChange={formik.handleChange}
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  className="w-full px-3 py-4 outline-none text-gray-700 text-lg"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-teal-700 text-xl px-2"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              <div className='mb-5 text-yellow-400'>{formik.errors.password}</div>
            </div>

            {/* Forgot Password */}
            {!insideRegister && (
              <div className="flex justify-end">
                <Link to="/forgot-password" className="text-teal-700 text-lg hover:underline">
                  Forgot password?
                </Link>
              </div>
            )}

            {/* Register / Login Button */}
            {insideRegister ?
              <button
                type='submit'
                className='w-full bg-[#11796f] hover:bg-[#0d655d] text-white py-5 rounded-xl text-xl transition duration-300'
              >
                Register
              </button>
              :
              <button
                type='submit'
                className='w-full bg-[#11796f] hover:bg-[#0d655d] text-white py-5 rounded-xl text-xl transition duration-300'
              >
                Login
              </button>
            }

            {/* Register / Login Link */}
            <div className="text-center pt-2">
              {insideRegister ?
                <p>
                  Already have an account?
                  <Link className='underlined text-teal-500' to="/login"> Login</Link>
                </p>
                :
                <p>
                  Don't have an account?
                  <Link className='underlined text-teal-500' to="/register"> Register</Link>
                </p>
              }
            </div>

            {/* Officer Registration Link - Only on Citizen Register Page */}
            {insideRegister === true && (
              <p className="text-center mt-4">
                Want to become an officer?
                <Link
                  to="/officer-register"
                  className="text-teal-600 ml-1 hover:underline"
                >
                  Apply here
                </Link>
              </p>
            )}

          </form>
        </div>

        {/* Bottom Text */}
        <p className="text-center text-gray-500 text-sm mt-8 mb-4">
          By using CivicCare, you can access your complaints and track their progress.
        </p>

      </div>

      {/* Toast Container */}
      <ToastContainer position='top-center' theme='colored' autoClose={3000} />

    </div>
  )
}

export default Auth
