import { useState, useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { useAuth } from '../lib/AuthContext.jsx'
import { db, storage } from '../lib/firebase.js'
import { collection, addDoc, getDocs, deleteDoc, doc, updateDoc } from 'firebase/firestore'
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage'

export function AdminPage() {
  const { user, login, logout, loading } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const [loginLoading, setLoginLoading] = useState(false)

  // Project form state
  const [title, setTitle] = useState('')
  const [location, setLocation] = useState('')
  const [beforeImage, setBeforeImage] = useState(null)
  const [afterImage, setAfterImage] = useState(null)
  const [featured, setFeatured] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [projects, setProjects] = useState([])
  const [loadingProjects, setLoadingProjects] = useState(false)

  // Testimonials state
  const [testimonials, setTestimonials] = useState([])
  const [loadingTestimonials, setLoadingTestimonials] = useState(false)

  // Contacts state
  const [contacts, setContacts] = useState([])
  const [loadingContacts, setLoadingContacts] = useState(false)

  // Active tab state
  const [activeTab, setActiveTab] = useState('projects')

  useEffect(() => {
    if (user) {
      fetchProjects()
      fetchTestimonials()
      fetchContacts()
    }
  }, [user])

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoginError('')
    setLoginLoading(true)

    try {
      await login(email, password)
    } catch (error) {
      setLoginError(error.message)
    } finally {
      setLoginLoading(false)
    }
  }

  const handleLogout = async () => {
    try {
      await logout()
    } catch (error) {
      console.error('Logout error:', error)
    }
  }

  const fetchProjects = async () => {
    setLoadingProjects(true)
    try {
      const querySnapshot = await getDocs(collection(db, 'projects'))
      const projectsData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }))
      setProjects(projectsData)
    } catch (error) {
      console.error('Error fetching projects:', error)
    } finally {
      setLoadingProjects(false)
    }
  }

  const fetchTestimonials = async () => {
    setLoadingTestimonials(true)
    try {
      const querySnapshot = await getDocs(collection(db, 'testimonials'))
      const testimonialsData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }))
      setTestimonials(testimonialsData)
    } catch (error) {
      console.error('Error fetching testimonials:', error)
    } finally {
      setLoadingTestimonials(false)
    }
  }

  const fetchContacts = async () => {
    setLoadingContacts(true)
    try {
      const querySnapshot = await getDocs(collection(db, 'contacts'))
      const contactsData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }))
      setContacts(contactsData)
    } catch (error) {
      console.error('Error fetching contacts:', error)
    } finally {
      setLoadingContacts(false)
    }
  }

  const handleImageUpload = async (file, path) => {
    const storageRef = ref(storage, `projects/${Date.now()}_${file.name}`)
    await uploadBytes(storageRef, file)
    return await getDownloadURL(storageRef)
  }

  const handleSubmitProject = async (e) => {
    e.preventDefault()
    if (!beforeImage || !title || !location) {
      alert('Please fill in all required fields and select a project image')
      return
    }

    setUploading(true)
    try {
      // Upload before image
      const beforeImageUrl = await handleImageUpload(beforeImage, 'before')

      // Upload after image if provided
      let afterImageUrl = null
      if (afterImage) {
        afterImageUrl = await handleImageUpload(afterImage, 'after')
      }

      // Save to Firestore
      await addDoc(collection(db, 'projects'), {
        title,
        location,
        beforeImage: beforeImageUrl,
        afterImage: afterImageUrl,
        featured,
        createdAt: new Date()
      })

      // Reset form
      setTitle('')
      setLocation('')
      setBeforeImage(null)
      setAfterImage(null)
      setFeatured(false)

      // Refresh projects list
      fetchProjects()

      alert('Project added successfully!')
    } catch (error) {
      console.error('Error adding project:', error)
      alert('Error adding project: ' + error.message)
    } finally {
      setUploading(false)
    }
  }

  const handleDeleteProject = async (projectId) => {
    if (!confirm('Are you sure you want to delete this project?')) {
      return
    }

    try {
      await deleteDoc(doc(db, 'projects', projectId))
      fetchProjects()
      alert('Project deleted successfully!')
    } catch (error) {
      console.error('Error deleting project:', error)
      alert('Error deleting project: ' + error.message)
    }
  }

  const handleToggleFeatured = async (projectId, currentFeatured) => {
    try {
      await updateDoc(doc(db, 'projects', projectId), {
        featured: !currentFeatured
      })
      fetchProjects()
    } catch (error) {
      console.error('Error updating featured status:', error)
      alert('Error updating featured status: ' + error.message)
    }
  }

  const handleToggleApproved = async (testimonialId, currentApproved) => {
    try {
      await updateDoc(doc(db, 'testimonials', testimonialId), {
        approved: !currentApproved
      })
      fetchTestimonials()
    } catch (error) {
      console.error('Error updating approval status:', error)
      alert('Error updating approval status: ' + error.message)
    }
  }

  const handleDeleteTestimonial = async (testimonialId) => {
    if (!confirm('Are you sure you want to delete this testimonial?')) {
      return
    }

    try {
      await deleteDoc(doc(db, 'testimonials', testimonialId))
      fetchTestimonials()
      alert('Testimonial deleted successfully!')
    } catch (error) {
      console.error('Error deleting testimonial:', error)
      alert('Error deleting testimonial: ' + error.message)
    }
  }

  const handleDeleteContact = async (contactId) => {
    if (!confirm('Are you sure you want to delete this contact submission?')) {
      return
    }

    try {
      await deleteDoc(doc(db, 'contacts', contactId))
      fetchContacts()
      alert('Contact submission deleted successfully!')
    } catch (error) {
      console.error('Error deleting contact:', error)
      alert('Error deleting contact: ' + error.message)
    }
  }

  if (loading) {
    return (
      <div className="min-h-dvh bg-stone-950 flex items-center justify-center">
        <div className="text-stone-50">Loading...</div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="min-h-dvh bg-stone-950">
        <Helmet>
          <title>Admin Login | Ohio Hardscapes</title>
          <meta name="robots" content="noindex,nofollow" />
        </Helmet>

        <div className="mx-auto max-w-md px-4 py-16">
          <h1 className="text-3xl font-black tracking-tight text-stone-50 mb-8">
            Admin Login
          </h1>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-stone-200">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="mt-1 block w-full rounded-md border-stone-600 bg-stone-800 px-3 py-2 text-stone-50 placeholder-stone-400 focus:border-amber-500 focus:outline-none focus:ring-amber-500"
                placeholder="admin@example.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-stone-200">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="mt-1 block w-full rounded-md border-stone-600 bg-stone-800 px-3 py-2 text-stone-50 placeholder-stone-400 focus:border-amber-500 focus:outline-none focus:ring-amber-500"
                placeholder="Enter password"
              />
            </div>

            {loginError && (
              <div className="text-red-400 text-sm">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              disabled={loginLoading}
              className="w-full rounded-md bg-amber-600 px-4 py-2 text-sm font-semibold text-stone-50 hover:bg-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 disabled:opacity-50"
            >
              {loginLoading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-dvh bg-stone-950">
      <Helmet>
        <title>Admin Panel | Ohio Hardscapes</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>

      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-black tracking-tight text-stone-50">
            Admin Panel
          </h1>
          <button
            onClick={handleLogout}
            className="rounded-md bg-stone-800 px-4 py-2 text-sm font-semibold text-stone-200 hover:bg-stone-700 focus:outline-none focus:ring-2 focus:ring-stone-500 focus:ring-offset-2"
          >
            Logout
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="mb-8">
          <div className="border-b border-stone-700">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab('projects')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'projects'
                    ? 'border-amber-500 text-amber-400'
                    : 'border-transparent text-stone-400 hover:text-stone-300 hover:border-stone-300'
                }`}
              >
                Projects ({projects.length})
              </button>
              <button
                onClick={() => setActiveTab('testimonials')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'testimonials'
                    ? 'border-amber-500 text-amber-400'
                    : 'border-transparent text-stone-400 hover:text-stone-300 hover:border-stone-300'
                }`}
              >
                Testimonials ({testimonials.length})
              </button>
              <button
                onClick={() => setActiveTab('contacts')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'contacts'
                    ? 'border-amber-500 text-amber-400'
                    : 'border-transparent text-stone-400 hover:text-stone-300 hover:border-stone-300'
                }`}
              >
                Contacts ({contacts.length})
              </button>
            </nav>
          </div>
        </div>

        {/* Add New Project Form - Only show on projects tab */}
        {activeTab === 'projects' && (
          <div className="mb-12 rounded-xl bg-stone-900/40 p-6 ring-1 ring-white/10">
            <h2 className="text-xl font-bold text-stone-50 mb-6">Add New Project</h2>

          <form onSubmit={handleSubmitProject} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-stone-200 mb-2">
                  Project Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  className="block w-full rounded-md border-stone-600 bg-stone-800 px-3 py-2 text-stone-50 placeholder-stone-400 focus:border-amber-500 focus:outline-none focus:ring-amber-500"
                  placeholder="Patio Installation"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-200 mb-2">
                  Location
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  required
                  className="block w-full rounded-md border-stone-600 bg-stone-800 px-3 py-2 text-stone-50 placeholder-stone-400 focus:border-amber-500 focus:outline-none focus:ring-amber-500"
                  placeholder="Columbus, OH"
                />
              </div>
            </div>

            <div className="flex items-center">
              <input
                id="featured"
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="h-4 w-4 rounded border-stone-600 bg-stone-800 text-amber-600 focus:ring-amber-500 focus:ring-offset-0"
              />
              <label htmlFor="featured" className="ml-2 text-sm font-medium text-stone-200">
                Feature this project on the homepage
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-stone-200 mb-2">
                  Project Image *
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setBeforeImage(e.target.files[0])}
                  required
                  className="block w-full text-stone-200 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-amber-600 file:text-stone-50 hover:file:bg-amber-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-200 mb-2">
                  After Image (Optional - for before/after display)
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setAfterImage(e.target.files[0])}
                  className="block w-full text-stone-200 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-amber-600 file:text-stone-50 hover:file:bg-amber-500"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={uploading}
              className="w-full rounded-md bg-amber-600 px-4 py-2 text-sm font-semibold text-stone-50 hover:bg-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 disabled:opacity-50"
            >
              {uploading ? 'Uploading...' : 'Add Project'}
            </button>
          </form>
        </div>
        )}

        {/* Projects List - Only show on projects tab */}
        {activeTab === 'projects' && (
          <div className="rounded-xl bg-stone-900/40 p-6 ring-1 ring-white/10">
            <h2 className="text-xl font-bold text-stone-50 mb-6">Projects ({projects.length})</h2>

          {loadingProjects ? (
            <div className="text-stone-400">Loading projects...</div>
          ) : projects.length === 0 ? (
            <div className="text-stone-400">No projects found. Add your first project above!</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <div key={project.id} className="rounded-lg bg-stone-800 p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-stone-50">{project.title}</h3>
                    {project.featured && (
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-amber-600 text-stone-50">
                        Featured
                      </span>
                    )}
                  </div>
                  <p className="text-stone-400 text-sm mb-4">{project.location}</p>

                  <div className="mb-4">
                    {project.afterImage ? (
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <p className="text-xs text-stone-400 mb-1">Before</p>
                          <img
                            src={project.beforeImage}
                            alt="Before"
                            className="w-full h-20 object-cover rounded"
                          />
                        </div>
                        <div>
                          <p className="text-xs text-stone-400 mb-1">After</p>
                          <img
                            src={project.afterImage}
                            alt="After"
                            className="w-full h-20 object-cover rounded"
                          />
                        </div>
                      </div>
                    ) : (
                      <div>
                        <p className="text-xs text-stone-400 mb-1">Project Image</p>
                        <img
                          src={project.beforeImage}
                          alt="Project"
                          className="w-full h-20 object-cover rounded"
                        />
                      </div>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => handleToggleFeatured(project.id, project.featured || false)}
                      className={`flex-1 rounded px-3 py-1 text-xs font-semibold text-stone-50 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                        project.featured
                          ? 'bg-stone-600 hover:bg-stone-500 focus:ring-stone-500'
                          : 'bg-amber-600 hover:bg-amber-500 focus:ring-amber-500'
                      }`}
                    >
                      {project.featured ? 'Unfeature' : 'Feature'}
                    </button>
                    <button
                      onClick={() => handleDeleteProject(project.id)}
                      className="flex-1 rounded bg-red-600 px-3 py-1 text-xs font-semibold text-stone-50 hover:bg-red-500 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        )}

        {/* Testimonials Management - Only show on testimonials tab */}
        {activeTab === 'testimonials' && (
          <div className="rounded-xl bg-stone-900/40 p-6 ring-1 ring-white/10">
            <h2 className="text-xl font-bold text-stone-50 mb-6">Testimonials ({testimonials.length})</h2>

          {loadingTestimonials ? (
            <div className="text-stone-400">Loading testimonials...</div>
          ) : testimonials.length === 0 ? (
            <div className="text-stone-400">No testimonials yet. Customers can submit reviews through the contact form!</div>
          ) : (
            <div className="space-y-4">
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="rounded-lg bg-stone-800 p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-stone-50">{testimonial.name}</h3>
                      {testimonial.approved && (
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-600 text-stone-50">
                          Approved
                        </span>
                      )}
                      {!testimonial.approved && (
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-stone-600 text-stone-50">
                          Pending
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <span
                          key={i}
                          className={`text-sm ${i < testimonial.rating ? 'text-yellow-400' : 'text-stone-600'}`}
                        >
                          ⭐
                        </span>
                      ))}
                    </div>
                  </div>
                  <blockquote className="text-stone-200 text-sm mb-4 italic">
                    "{testimonial.review}"
                  </blockquote>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleToggleApproved(testimonial.id, testimonial.approved || false)}
                      className={`flex-1 rounded px-3 py-1 text-xs font-semibold text-stone-50 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                        testimonial.approved
                          ? 'bg-stone-600 hover:bg-stone-500 focus:ring-stone-500'
                          : 'bg-green-600 hover:bg-green-500 focus:ring-green-500'
                      }`}
                    >
                      {testimonial.approved ? 'Unapprove' : 'Approve'}
                    </button>
                    <button
                      onClick={() => handleDeleteTestimonial(testimonial.id)}
                      className="flex-1 rounded bg-red-600 px-3 py-1 text-xs font-semibold text-stone-50 hover:bg-red-500 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        )}

        {/* Contacts Management - Only show on contacts tab */}
        {activeTab === 'contacts' && (
          <div className="rounded-xl bg-stone-900/40 p-6 ring-1 ring-white/10">
            <h2 className="text-xl font-bold text-stone-50 mb-6">Contact Submissions ({contacts.length})</h2>

            {loadingContacts ? (
              <div className="text-stone-400">Loading contacts...</div>
            ) : contacts.length === 0 ? (
              <div className="text-stone-400">No contact submissions yet. Customers can submit inquiries through the contact form!</div>
            ) : (
              <div className="space-y-4">
                {contacts.map((contact) => (
                  <div key={contact.id} className="rounded-lg bg-stone-800 p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-stone-50">{contact.name}</h3>
                      <span className="text-xs text-stone-400">
                        {contact.timestamp?.toDate ? contact.timestamp.toDate().toLocaleDateString() : 'No date'}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <p className="text-stone-400 text-sm">Email</p>
                        <p className="text-stone-200">{contact.email}</p>
                      </div>
                      <div>
                        <p className="text-stone-400 text-sm">Phone</p>
                        <p className="text-stone-200">{contact.phone || 'Not provided'}</p>
                      </div>
                    </div>
                    <div className="mb-4">
                      <p className="text-stone-400 text-sm">Project Type</p>
                      <p className="text-stone-200">{contact.projectType}</p>
                    </div>
                    <div className="mb-4">
                      <p className="text-stone-400 text-sm">Message</p>
                      <p className="text-stone-200 italic">"{contact.message}"</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleDeleteContact(contact.id)}
                        className="flex-1 rounded bg-red-600 px-3 py-1 text-xs font-semibold text-stone-50 hover:bg-red-500 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

