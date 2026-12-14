import { Helmet } from 'react-helmet-async'
import { useState } from 'react'
import { COMPANY } from '../lib/constants.js'
import { CallNowLink } from '../components/CallNowLink.jsx'
import { db } from '../lib/firebase.js'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'

function TestimonialForm() {
  const [formData, setFormData] = useState({
    name: '',
    review: '',
    rating: 5
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)

    try {
      await addDoc(collection(db, 'testimonials'), {
        ...formData,
        rating: Number(formData.rating),
        approved: false,
        timestamp: serverTimestamp(),
      })

      setSubmitStatus('success')
      setFormData({
        name: '',
        review: '',
        rating: 5
      })
    } catch (error) {
      console.error('Error submitting testimonial:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 rounded-xl bg-stone-900/40 p-6 ring-1 ring-white/10">
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="testimonial-name" className="block text-sm font-medium text-stone-200">
            Your Name *
          </label>
          <input
            type="text"
            id="testimonial-name"
            name="name"
            required
            value={formData.name}
            onChange={handleInputChange}
            className="mt-1 block w-full rounded-md border-stone-600 bg-stone-800 px-3 py-2 text-stone-50 placeholder-stone-400 shadow-sm focus:border-earth-400 focus:outline-none focus:ring-1 focus:ring-earth-400"
            placeholder="John Doe"
          />
        </div>

        <div>
          <label htmlFor="rating" className="block text-sm font-medium text-stone-200">
            Rating *
          </label>
          <select
            id="rating"
            name="rating"
            value={formData.rating}
            onChange={handleInputChange}
            className="mt-1 block w-full rounded-md border-stone-600 bg-stone-800 px-3 py-2 text-stone-50 shadow-sm focus:border-earth-400 focus:outline-none focus:ring-1 focus:ring-earth-400"
          >
            <option value={5}>⭐⭐⭐⭐⭐ Excellent (5 stars)</option>
            <option value={4}>⭐⭐⭐⭐ Very Good (4 stars)</option>
            <option value={3}>⭐⭐⭐ Good (3 stars)</option>
            <option value={2}>⭐⭐ Fair (2 stars)</option>
            <option value={1}>⭐ Poor (1 star)</option>
          </select>
        </div>
      </div>

      <div className="mt-6">
        <label htmlFor="review" className="block text-sm font-medium text-stone-200">
          Your Review *
        </label>
        <textarea
          id="review"
          name="review"
          required
          rows={4}
          value={formData.review}
          onChange={handleInputChange}
          className="mt-1 block w-full rounded-md border-stone-600 bg-stone-800 px-3 py-2 text-stone-50 placeholder-stone-400 shadow-sm focus:border-earth-400 focus:outline-none focus:ring-1 focus:ring-earth-400"
          placeholder="Tell us about your experience with Ohio Hardscapes..."
        />
      </div>

      <div className="mt-6">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center rounded-md bg-moss-600 px-6 py-3 text-sm font-black uppercase tracking-wide text-stone-50 shadow-hard ring-1 ring-moss-300/25 transition hover:bg-moss-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Submitting...' : 'Submit Review'}
        </button>
      </div>

      {submitStatus === 'success' && (
        <div className="mt-4 rounded-md bg-green-900/40 p-4 ring-1 ring-green-400/20">
          <div className="text-sm text-green-300">
            Thank you for your review! It will be published after approval.
          </div>
        </div>
      )}

      {submitStatus === 'error' && (
        <div className="mt-4 rounded-md bg-red-900/40 p-4 ring-1 ring-red-400/20">
          <div className="text-sm text-red-300">
            Sorry, there was an error submitting your review. Please try again.
          </div>
        </div>
      )}
    </form>
  )
}

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)

    try {
      await addDoc(collection(db, 'contacts'), {
        ...formData,
        timestamp: serverTimestamp(),
        status: 'new'
      })

      setSubmitStatus('success')
      setFormData({
        name: '',
        email: '',
        phone: '',
        projectType: '',
        message: ''
      })
    } catch (error) {
      console.error('Error submitting form:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="bg-stone-950">
      <Helmet>
        <title>Contact | Ohio Hardscapes</title>
        <meta
          name="description"
          content="Call Ohio Hardscapes LLC for patios, retaining walls, and outdoor living spaces in Northeast Ohio. Free estimates available."
        />
      </Helmet>

      <div className="mx-auto max-w-6xl px-4 py-16">
        <h1 className="text-4xl font-black tracking-tight text-stone-50">
          Contact
        </h1>
        <p className="mt-3 max-w-2xl text-stone-300">
          The fastest way to get a quote is to call.
        </p>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
          <CallNowLink className="inline-flex items-center justify-center rounded-md bg-earth-400 px-5 py-4 text-sm font-black uppercase tracking-wide text-stone-950 shadow-hard ring-1 ring-earth-200/40 transition hover:bg-earth-300">
            Call {COMPANY.phoneDisplay}
          </CallNowLink>
          <div className="text-sm text-stone-300">
            Free estimates for patios, retaining walls, and landscaping.
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-xl bg-stone-900/40 p-6 ring-1 ring-white/10">
            <div className="text-xs font-black uppercase tracking-[0.22em] text-stone-200">
              Phone
            </div>
            <div className="mt-2 text-2xl font-black text-stone-50">
              {COMPANY.phoneDisplay}
            </div>
            <div className="mt-4 text-sm text-stone-300">
              Tap-to-call from your phone. We’ll ask a few questions and set up
              a time to look at the project.
            </div>
          </div>

          <div className="rounded-xl bg-stone-900/40 p-6 ring-1 ring-white/10">
            <div className="text-xs font-black uppercase tracking-[0.22em] text-stone-200">
              Message
            </div>
            <div className="mt-2 text-sm text-stone-300">
              Send us a message and we'll get back to you within 24 hours.
            </div>
          </div>
        </div>

        <div className="mt-10">
          <form onSubmit={handleSubmit} className="rounded-xl bg-stone-900/40 p-6 ring-1 ring-white/10">
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-stone-200">
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  className="mt-1 block w-full rounded-md border-stone-600 bg-stone-800 px-3 py-2 text-stone-50 placeholder-stone-400 shadow-sm focus:border-earth-400 focus:outline-none focus:ring-1 focus:ring-earth-400"
                  placeholder="Your full name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-stone-200">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  className="mt-1 block w-full rounded-md border-stone-600 bg-stone-800 px-3 py-2 text-stone-50 placeholder-stone-400 shadow-sm focus:border-earth-400 focus:outline-none focus:ring-1 focus:ring-earth-400"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-stone-200">
                  Phone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="mt-1 block w-full rounded-md border-stone-600 bg-stone-800 px-3 py-2 text-stone-50 placeholder-stone-400 shadow-sm focus:border-earth-400 focus:outline-none focus:ring-1 focus:ring-earth-400"
                  placeholder="(216) 555-0123"
                />
              </div>

              <div>
                <label htmlFor="projectType" className="block text-sm font-medium text-stone-200">
                  Project Type
                </label>
                <select
                  id="projectType"
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleInputChange}
                  className="mt-1 block w-full rounded-md border-stone-600 bg-stone-800 px-3 py-2 text-stone-50 shadow-sm focus:border-earth-400 focus:outline-none focus:ring-1 focus:ring-earth-400"
                >
                  <option value="">Select a project type</option>
                  <option value="patio">Patio</option>
                  <option value="retaining-wall">Retaining Wall</option>
                  <option value="walkway">Walkway</option>
                  <option value="driveway">Driveway</option>
                  <option value="outdoor-living">Outdoor Living Space</option>
                  <option value="landscaping">Landscaping</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div className="mt-6">
              <label htmlFor="message" className="block text-sm font-medium text-stone-200">
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                value={formData.message}
                onChange={handleInputChange}
                className="mt-1 block w-full rounded-md border-stone-600 bg-stone-800 px-3 py-2 text-stone-50 placeholder-stone-400 shadow-sm focus:border-earth-400 focus:outline-none focus:ring-1 focus:ring-earth-400"
                placeholder="Tell us about your project..."
              />
            </div>

            <div className="mt-6">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center rounded-md bg-stone-400 px-6 py-3 text-sm font-black uppercase tracking-wide text-stone-950 shadow-hard ring-1 ring-earth-200/40 transition hover:bg-earth-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </div>

            {submitStatus === 'success' && (
              <div className="mt-4 rounded-md bg-green-900/40 p-4 ring-1 ring-green-400/20">
                <div className="text-sm text-green-300">
                  Thank you! Your message has been sent. We'll get back to you within 24 hours.
                </div>
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="mt-4 rounded-md bg-red-900/40 p-4 ring-1 ring-red-400/20">
                <div className="text-sm text-red-300">
                  Sorry, there was an error sending your message. Please try calling us instead.
                </div>
              </div>
            )}
          </form>
        </div>

        {/* Testimonials Form */}
        <div className="mt-16">
          <h2 className="text-2xl font-black tracking-tight text-stone-50">
            Leave a Review
          </h2>
          <p className="mt-2 text-stone-300">
            Share your experience with Ohio Hardscapes. Your review helps others find quality hardscaping services.
          </p>

          <TestimonialForm />
        </div>
      </div>
    </div>
  )
}

