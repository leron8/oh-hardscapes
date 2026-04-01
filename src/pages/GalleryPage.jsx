import { Helmet } from 'react-helmet-async'
import { useState, useEffect } from 'react'
import { db, storage } from '../lib/firebase.js'
import { collection, getDocs } from 'firebase/firestore'
import { getDownloadURL, ref } from 'firebase/storage'

export function GalleryPage() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedProject, setSelectedProject] = useState(null)

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'projects'))
        const projectsData = []

        for (const doc of querySnapshot.docs) {
          const projectData = { id: doc.id, ...doc.data() }

          // If there are before/after images, get their URLs
          if (projectData.beforeImage) {
            try {
              projectData.beforeImageUrl = await getDownloadURL(ref(storage, projectData.beforeImage))
            } catch (error) {
              console.error('Error getting before image URL:', error)
            }
          }

          if (projectData.afterImage) {
            try {
              projectData.afterImageUrl = await getDownloadURL(ref(storage, projectData.afterImage))
            } catch (error) {
              console.error('Error getting after image URL:', error)
            }
          }

          projectsData.push(projectData)
        }

        setProjects(projectsData)
      } catch (error) {
        console.error('Error fetching projects:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchProjects()
  }, [])

  const openModal = (project) => {
    setSelectedProject(project)
  }

  const closeModal = () => {
    setSelectedProject(null)
  }

  return (
    <div className="bg-stone-950">
      <Helmet>
        <title>Project Gallery | Ohio Hardscapes</title>
        <meta
          name="description"
          content="See before-and-after hardscaping projects from Ohio Hardscapes LLC across Northeast Ohio."
        />
      </Helmet>

      <div className="mx-auto max-w-6xl px-4 py-16">
        <h1 className="text-4xl font-black tracking-tight text-stone-50">
          Gallery
        </h1>
        <p className="mt-3 max-w-2xl text-stone-300">
          See our recent hardscaping projects across Northeast Ohio.
        </p>

        {loading ? (
          <div className="mt-10 flex items-center justify-center">
            <div className="text-stone-400">Loading projects...</div>
          </div>
        ) : projects.length === 0 ? (
          <div className="mt-10 rounded-xl bg-stone-900/40 p-6 ring-1 ring-white/10">
            <div className="text-sm font-semibold text-stone-200">
              No projects yet
            </div>
            <div className="mt-2 text-sm text-stone-400">
              Projects will appear here once added to Firestore.
            </div>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <div
                key={project.id}
                className="group cursor-pointer rounded-xl bg-stone-900/40 ring-1 ring-white/10 transition hover:ring-white/20"
                onClick={() => openModal(project)}
              >
                <div className="aspect-square overflow-hidden rounded-t-xl">
                  {project.afterImageUrl ? (
                    <img
                      src={project.afterImageUrl}
                      alt={`${project.title} - After`}
                      className="h-full w-full object-cover transition group-hover:scale-105"
                    />
                  ) : project.beforeImageUrl ? (
                    <img
                      src={project.beforeImageUrl}
                      alt={project.title}
                      className="h-full w-full object-cover transition group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-stone-800 text-stone-400">
                      No image
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-stone-50">{project.title}</h3>
                  <p className="mt-1 text-sm text-stone-400">{project.description}</p>
                  <div className="mt-2 text-xs text-stone-500">
                    {project.afterImageUrl ? 'Click to see before/after' : 'Click to view full size'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <div className="relative max-h-full max-w-4xl overflow-auto rounded-xl bg-stone-900 p-6">
            <button
              onClick={closeModal}
              className="absolute right-4 top-4 text-stone-400 hover:text-stone-200"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <h2 className="text-2xl font-bold text-stone-50">{selectedProject.title}</h2>
            <p className="mt-2 text-stone-300">{selectedProject.description}</p>

            <div className={`mt-6 grid gap-4 ${selectedProject.afterImageUrl ? 'md:grid-cols-2' : ''}`}>
              {selectedProject.beforeImageUrl && (
                <div>
                  <h3 className="mb-2 text-sm font-semibold text-stone-200">
                    {selectedProject.afterImageUrl ? 'Before' : 'Project Image'}
                  </h3>
                  <img
                    src={selectedProject.beforeImageUrl}
                    alt={`${selectedProject.title} - ${selectedProject.afterImageUrl ? 'Before' : 'Project'}`}
                    className="w-full rounded-lg"
                  />
                </div>
              )}

              {selectedProject.afterImageUrl && (
                <div>
                  <h3 className="mb-2 text-sm font-semibold text-stone-200">After</h3>
                  <img
                    src={selectedProject.afterImageUrl}
                    alt={`${selectedProject.title} - After`}
                    className="w-full rounded-lg"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

