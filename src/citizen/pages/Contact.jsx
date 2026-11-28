import React, { useRef } from 'react'
import { FaPaperPlane, FaPhoneAlt } from 'react-icons/fa'
import { FaLocationDot } from 'react-icons/fa6'
import { MdEmail } from 'react-icons/md'
import CitizenHeader from '../components/CitizenHeader'
import { ToastContainer, toast } from 'react-toastify'
import emailjs from '@emailjs/browser'

function Contact() {

  const form = useRef()

  const sendEmail = async (e) => {
    e.preventDefault()

    const formData = new FormData(form.current)

    const name = formData.get('name').trim()
    const email = formData.get('email').trim()
    const message = formData.get('message').trim()

    if (!name || !email || !message) {
      toast.warning('Please fill all the fields')
      return
    }

    try {
      await emailjs.send(
        import.meta.env.VITE_SERRVICE_ID,
        import.meta.env.VITE_TEMPLATE_ID,
        {
          name,
          email,
          message,
          time: new Date().toLocaleString()
        },
        {
          publicKey: import.meta.env.VITE_PUBLIC_KEY
        }
      )

      toast.success('Thank you for contacting CivicCare! Our team will get back to you soon.')
      form.current.reset()

    } catch (error) {
      console.log('Email sending failed:', error)
      toast.error('Message could not be sent. Please try again.')
    }
  }

  return (
    <>
      <CitizenHeader />

      <div className='md:px-20 p-5 my-5'>
        <h1 className='text-center text-3xl font-bold mt-5'>Contact US</h1>

        <p className='text-justify'>
          "We would love to hear from you! Whether you have a question about our services,
          need help, or just want to share feedback, our team is always here to help.
          Drop us a message using the form below or reach out directly, and we will get
          back to you within 24 hours."
        </p>

        <div className='md:grid grid-cols-3 items-center md:px-4 p-5 mt-5 md:mt-0'>

          <div className='flex items-center'>
            <div style={{ width: '50px', height: '50px', borderRadius: '50%' }}
              className='flex items-center justify-center bg-gray-200'>
              <FaLocationDot />
            </div>
            <p className='ms-5'>123 Main street, 123455</p>
          </div>

          <div className='flex items-center'>
            <div style={{ width: '50px', height: '50px', borderRadius: '50%' }}
              className='flex items-center justify-center bg-gray-200'>
              <FaPhoneAlt />
            </div>
            <p className='ms-5'>123736734</p>
          </div>

          <div className='flex items-center'>
            <div style={{ width: '50px', height: '50px', borderRadius: '50%' }}
              className='flex items-center justify-center bg-gray-200'>
              <MdEmail />
            </div>
            <p className='ms-5'>helpdesk@civiccare.com</p>
          </div>

        </div>

        <div className='md:grid grid-cols-2 gap-10 p-5 md:px-40 items-center'>

          <div className='bg-gray-200 p-5 text-center'>
            <h1 className='font-semibold text-2xl'>Send Us Message</h1>

            <form ref={form} onSubmit={sendEmail}>

              <div className='mb-5 my-10'>
                <input
                  name='name'
                  type='text'
                  placeholder='Name'
                  required
                  className='bg-white w-full p-2 rounded'
                />
              </div>

              <div className='mb-5 my-10'>
                <input
                  name='email'
                  type='email'
                  placeholder='Email'
                  required
                  className='bg-white w-full p-2 rounded'
                />
              </div>

              <div className='mb-5 my-10'>
                <textarea
                  name='message'
                  placeholder='Message'
                  required
                  rows='4'
                  className='bg-white w-full p-2 rounded'
                />
              </div>

              <div>
                <button
                  type='submit'
                  className='bg-black p-2 w-full text-white text-lg flex justify-center items-center rounded'
                >
                  <FaPaperPlane className='me-2 ms-2' />
                  Submit
                </button>
              </div>

            </form>
          </div>

          <div className='mt-3 md:mt-0'>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3928.975217565077!2d76.34006767479389!3d10.018903590087497!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080ffce877d5ef%3A0x8bef6870ad11b98!2sLuminar%20Technolab!5e0!3m2!1sen!2sin!4v1789543166268!5m2!1sen!2sin"
              width="100%"
              height="400"
              style={{ border: '0' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>

        </div>
      </div>

      <ToastContainer position='top-center' theme='colored' autoClose={3000} />
    </>
  )
}

export default Contact
