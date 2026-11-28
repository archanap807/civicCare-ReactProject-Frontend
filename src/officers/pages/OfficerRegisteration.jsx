
import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import { ToastContainer, toast } from 'react-toastify'
import { registerOfficerAPI } from '../../service/allAPI'

function OfficerRegisteration() {

  const navigate = useNavigate()

  const formik = useFormik({
    initialValues: {
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
      phone: '',
      address: '',
      workplace: ''
    },

    validationSchema: Yup.object({
      username: Yup.string().min(3, 'Minimum 3 characters').required('Required'),
      email: Yup.string().email('Invalid email').required('Required'),
      password: Yup.string().min(6, 'Minimum 6 characters').required('Required'),
      confirmPassword: Yup.string()
        .oneOf([Yup.ref('password')], 'Passwords must match')
        .required('Required'),
      phone: Yup.string().required('Required'),
      address: Yup.string().required('Required'),
      workplace: Yup.string().required('Required')
    }),

    onSubmit: async (values, { resetForm }) => {
      try {
        const { confirmPassword, ...officerData } = values

        const result = await registerOfficerAPI(officerData)

        if (result.status === 201) {
          toast.success('Application submitted successfully! Waiting for admin approval.')

          resetForm()

          setTimeout(() => {
            navigate('/login')
          }, 2000)
        }
      } catch (error) {
        toast.error(
          error.response?.data?.message || 'Application submission failed'
        )
      }
    }
  })

  return (
    <div className="min-h-screen bg-[#e5f3f0]">
     

      <div className="max-w-3xl mx-auto px-5 py-10">
        <div className="bg-white rounded-3xl shadow-sm p-6 md:p-10">

          <h1 className="text-3xl font-serif text-center text-[#245b53] mb-3">
            Officer Registration
          </h1>

          <p className="text-center text-gray-500 mb-8">
            Submit your details to apply as a CivicCare officer.
          </p>

          <form onSubmit={formik.handleSubmit} className="space-y-5">

            {/* Username */}
            <div>
              <label className="block mb-2">Username</label>
              <input
                name="username"
                value={formik.values.username}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Enter username"
                className="w-full p-3 border rounded-lg outline-none focus:border-teal-700"
              />
              {formik.touched.username && formik.errors.username && (
                <p className="text-red-500 text-sm">{formik.errors.username}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block mb-2">Email</label>
              <input
                name="email"
                type="email"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Enter email"
                className="w-full p-3 border rounded-lg outline-none focus:border-teal-700"
              />
              {formik.touched.email && formik.errors.email && (
                <p className="text-red-500 text-sm">{formik.errors.email}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block mb-2">Password</label>
              <input
                name="password"
                type="password"
                value={formik.values.password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Create password"
                className="w-full p-3 border rounded-lg outline-none focus:border-teal-700"
              />
              {formik.touched.password && formik.errors.password && (
                <p className="text-red-500 text-sm">{formik.errors.password}</p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block mb-2">Confirm Password</label>
              <input
                name="confirmPassword"
                type="password"
                value={formik.values.confirmPassword}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Confirm password"
                className="w-full p-3 border rounded-lg outline-none focus:border-teal-700"
              />
              {formik.touched.confirmPassword && formik.errors.confirmPassword && (
                <p className="text-red-500 text-sm">
                  {formik.errors.confirmPassword}
                </p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label className="block mb-2">Phone</label>
              <input
                name="phone"
                value={formik.values.phone}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Enter phone number"
                className="w-full p-3 border rounded-lg outline-none focus:border-teal-700"
              />
              {formik.touched.phone && formik.errors.phone && (
                <p className="text-red-500 text-sm">{formik.errors.phone}</p>
              )}
            </div>

            {/* Address */}
            <div>
              <label className="block mb-2">Address</label>
              <textarea
                name="address"
                value={formik.values.address}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Enter your address"
                className="w-full p-3 border rounded-lg outline-none focus:border-teal-700"
              />
              {formik.touched.address && formik.errors.address && (
                <p className="text-red-500 text-sm">{formik.errors.address}</p>
              )}
            </div>

            {/* Workplace */}
            <div>
              <label className="block mb-2">Workplace</label>
              <input
                name="workplace"
                value={formik.values.workplace}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Enter workplace"
                className="w-full p-3 border rounded-lg outline-none focus:border-teal-700"
              />
              {formik.touched.workplace && formik.errors.workplace && (
                <p className="text-red-500 text-sm">{formik.errors.workplace}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-[#11796f] hover:bg-[#0d655d] text-white py-4 rounded-xl text-lg"
            >
              Submit Application
            </button>

            <p className="text-center text-gray-600">
              Already have an account?
              <Link to="/login" className="text-teal-600 ml-1 hover:underline">
                Login
              </Link>
            </p>

          </form>
        </div>
      </div>

      <ToastContainer position="top-center" theme="colored" autoClose={3000} />
    </div>
  )
}

export default OfficerRegisteration
