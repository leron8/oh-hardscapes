import { Helmet } from 'react-helmet-async'
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { COMPANY, SERVICE_AREAS } from '../lib/constants.js'
import { CallNowLink } from '../components/CallNowLink.jsx'
import { db } from '../lib/firebase.js'
import { collection, query, where, getDocs } from 'firebase/firestore'

function SectionTitle({ kicker, title, subtitle }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {kicker ? (
        <div className="text-xs font-black uppercase tracking-[0.22em] text-earth-200/80">
          {kicker}
        </div>
      ) : null}
      <h2 className="mt-3 text-3xl font-black tracking-tight text-stone-50 md:text-4xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-3 text-base text-stone-300 md:text-lg">{subtitle}</p>
      ) : null}
    </div>
  )
}

export function HomePage() {
  const [featuredProjects, setFeaturedProjects] = useState([])
  const [testimonials, setTestimonials] = useState([])
  const [loading, setLoading] = useState(true)
  const [testimonialsLoading, setTestimonialsLoading] = useState(true)
  const [selectedProject, setSelectedProject] = useState(null)

  useEffect(() => {
    const fetchFeaturedProjects = async () => {
      try {
        const q = query(collection(db, 'projects'), where('featured', '==', true))
        const querySnapshot = await getDocs(q)
        const projects = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }))
        setFeaturedProjects(projects)
      } catch (error) {
        console.error('Error fetching featured projects:', error)
      } finally {
        setLoading(false)
      }
    }

    const fetchTestimonials = async () => {
      try {
        const q = query(collection(db, 'testimonials'), where('approved', '==', true))
        const querySnapshot = await getDocs(q)
        const testimonialsData = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }))
        setTestimonials(testimonialsData)
      } catch (error) {
        console.error('Error fetching testimonials:', error)
      } finally {
        setTestimonialsLoading(false)
      }
    }

    fetchFeaturedProjects()
    fetchTestimonials()
  }, [])

  const openProjectModal = (project) => {
    setSelectedProject(project)
  }

  const closeProjectModal = () => {
    setSelectedProject(null)
  }
  return (
    <>
      <Helmet>
        <title>Custom Patios & Hardscaping in Northeast Ohio | Ohio Hardscapes</title>
        <meta
          name="description"
          content="Transform your outdoor space with custom patios, retaining walls, and hardscaping services in Northeast Ohio. Free estimates available."
        />
      </Helmet>

      <h1 className="sr-only">Custom Patios & Hardscaping in Northeast Ohio</h1>

      <section className="relative isolate min-h-[92dvh] overflow-hidden bg-stone-950">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1592595896551-12b371d546d5?auto=format&fit=crop&w=2400&q=70"
            alt="Patio project in Northeast Ohio"
            className="h-full w-full object-cover opacity-50"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-stone-950/75 via-stone-950/60 to-stone-950" />
        </div>

        <div className="relative mx-auto flex max-w-6xl flex-col gap-6 px-4 pb-20 pt-16 md:pt-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-stone-900/60 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-stone-200 ring-1 ring-white/10">
              Free estimates • Quality craftsmanship • Northeast Ohio
            </div>

            <h1 className="mt-6 text-4xl font-black tracking-tight text-stone-50 md:text-6xl">
              Custom Patios &amp; Hardscaping in {COMPANY.serviceAreaHeadline}
            </h1>

            <p className="mt-4 text-lg font-semibold text-stone-200 md:text-xl">
              Paver patios, retaining walls, and outdoor living spaces.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <CallNowLink className="inline-flex items-center justify-center rounded-md bg-stone-400 px-5 py-4 text-sm font-black uppercase tracking-wide text-stone-950 shadow-hard ring-1 ring-earth-200/40 transition hover:bg-earth-300">
                Call Now for a Free Estimate
              </CallNowLink>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-md bg-stone-900/60 px-5 py-4 text-sm font-black uppercase tracking-wide text-stone-50 ring-1 ring-white/10 transition hover:bg-stone-800/60"
              >
                Get Quote Online
              </Link>
              <div className="text-sm text-stone-200">
                Or call{' '}
                <CallNowLink className="font-black text-moss-200 hover:text-moss-100">
                  {COMPANY.phoneDisplay}
                </CallNowLink>
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              {
                label: 'Fast response',
                value: 'Calls returned quickly',
              },
              {
                label: 'Built to last',
                value: 'Proper base & drainage',
              },
              {
                label: 'Local crews',
                value: 'Northeast Ohio service',
              },
            ].map((card) => (
              <div
                key={card.label}
                className="rounded-lg bg-stone-900/55 p-5 ring-1 ring-white/10"
              >
                <div className="text-xs font-black uppercase tracking-[0.18em] text-stone-300">
                  {card.label}
                </div>
                <div className="mt-2 text-lg font-extrabold text-stone-50">
                  {card.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {(loading || featuredProjects.length > 0) && (
      <section className="bg-stone-900 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <SectionTitle
            kicker="Before & After"
            title="Featured transformations"
            subtitle="Real projects across Northeast Ohio. Tap-to-call for an estimate."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {loading ? (
              <div className="col-span-3 text-center text-stone-400">
                Loading featured projects...
              </div>
            ) : featuredProjects.length === 0 ? (
              <div className="col-span-3 text-center text-stone-400">
                No featured projects yet. Check back soon!
              </div>
            ) : (
              featuredProjects.map((p) => (
                <div
                  key={p.id}
                  className="group cursor-pointer overflow-hidden rounded-xl bg-stone-950 ring-1 ring-white/10 transition hover:ring-white/20"
                  onClick={() => openProjectModal(p)}
                >
                  {p.afterImage ? (
                    <div className="grid grid-cols-2">
                      <div className="relative">
                        <img
                          src={p.beforeImage}
                          alt={`${p.title} before`}
                          className="h-48 w-full object-cover"
                          loading="lazy"
                        />
                        <div className="absolute left-2 top-2 rounded bg-stone-400/90 px-2 py-1 text-[11px] font-black uppercase tracking-wide text-stone-100 ring-1 ring-white/10">
                          Before
                        </div>
                      </div>
                      <div className="relative">
                        <img
                          src={p.afterImage}
                          alt={`${p.title} after`}
                          className="h-48 w-full object-cover"
                          loading="lazy"
                        />
                        <div className="absolute left-2 top-2 rounded bg-stone-400/90 px-2 py-1 text-[11px] font-black uppercase tracking-wide text-stone-950 ring-1 ring-earth-200/40">
                          After
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="relative">
                      <img
                        src={p.beforeImage}
                        alt={p.title}
                        className="h-48 w-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  )}
                  <div className="space-y-1 p-5">
                    <div className="text-base font-extrabold text-stone-50">
                      {p.title}
                    </div>
                    <div className="text-sm text-stone-300">{p.location}</div>
                    <div className="pt-3">
                      <CallNowLink className="inline-flex items-center justify-center rounded-md bg-moss-700 px-3 py-2 text-xs font-black uppercase tracking-wide text-stone-50 ring-1 ring-moss-300/25 hover:bg-moss-600">
                        Get pricing
                      </CallNowLink>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>
      )}

      <section className="bg-stone-950 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <SectionTitle
            kicker="Services"
            title="Hardscaping done right"
            subtitle="Strong base prep, clean edges, and materials that match your home."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                title: 'Patios',
                desc: 'Paver patios built for drainage, stability, and clean lines.',
              },
              {
                title: 'Retaining Walls',
                desc: 'Engineered block walls that look sharp and hold up long-term.',
              },
              {
                title: 'Landscaping',
                desc: 'Grading, edging, stone, and finishing touches to complete the space.',
              },
            ].map((s) => (
              <div
                key={s.title}
                className="rounded-xl bg-stone-900/40 p-6 ring-1 ring-white/10"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-earth-400/15 ring-1 ring-earth-200/25">
                  <span className="text-sm font-black text-earth-200">
                    {s.title[0]}
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-black tracking-tight text-stone-50">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm text-stone-300">{s.desc}</p>
                <div className="mt-5">
                  <CallNowLink className="text-sm font-black text-moss-200 hover:text-moss-100">
                    Call for details →
                  </CallNowLink>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {(testimonialsLoading || testimonials.length > 0) && (
      <section className="bg-stone-900 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <SectionTitle
            kicker="Reviews"
            title="Trust built project by project"
            subtitle="Homeowners choose us for quality, communication, and clean work sites."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {testimonialsLoading ? (
              <div className="col-span-3 text-center text-stone-400">
                Loading testimonials...
              </div>
            ) : testimonials.length === 0 ? (
              <div className="col-span-3 text-center text-stone-400">
                No reviews yet. Be the first to leave a review!
              </div>
            ) : (
              testimonials.map((t) => (
                <figure
                  key={t.id}
                  className="rounded-xl bg-stone-950 p-6 ring-1 ring-white/10"
                >
                  <div className="flex items-center mb-3">
                    {[...Array(5)].map((_, i) => (
                      <span
                        key={i}
                        className={`text-sm ${i < t.rating ? 'text-yellow-400' : 'text-stone-600'}`}
                      >
                        ⭐
                      </span>
                    ))}
                  </div>
                  <blockquote className="text-sm text-stone-200">
                    "{t.review}"
                  </blockquote>
                  <figcaption className="mt-4 text-xs font-black uppercase tracking-[0.22em] text-stone-400">
                    {t.name}
                  </figcaption>
                </figure>
              ))
            )}
          </div>
        </div>
      </section>
      )}

      <section className="bg-stone-950 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid items-center gap-8 rounded-2xl bg-gradient-to-r from-earth-400/20 via-moss-600/15 to-stone-900 p-8 ring-1 ring-white/10 md:grid-cols-2 md:p-10">
            <div>
              <div className="text-xs font-black uppercase tracking-[0.22em] text-stone-200">
                Service areas
              </div>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-stone-50">
                Cleveland to Akron and everywhere between
              </h2>
              <p className="mt-3 text-sm text-stone-300">
                {SERVICE_AREAS.join(', ')}
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
              <CallNowLink className="inline-flex items-center justify-center rounded-md bg-stone-400 px-5 py-4 text-sm font-black uppercase tracking-wide text-stone-950 shadow-hard ring-1 ring-earth-200/40 transition hover:bg-earth-300">
                Call {COMPANY.phoneDisplay}
              </CallNowLink>
              <CallNowLink className="inline-flex items-center justify-center rounded-md bg-stone-950/40 px-5 py-4 text-sm font-black uppercase tracking-wide text-stone-50 ring-1 ring-white/10 hover:bg-stone-950/60">
                Free estimate
              </CallNowLink>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-md bg-moss-600 px-5 py-4 text-sm font-black uppercase tracking-wide text-stone-50 ring-1 ring-moss-300/25 transition hover:bg-moss-500"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Project Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <div className="relative max-h-full max-w-4xl overflow-auto rounded-xl bg-stone-900 p-6">
            <button
              onClick={closeProjectModal}
              className="absolute right-4 top-4 text-stone-400 hover:text-stone-200"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <h2 className="text-2xl font-bold text-stone-50">{selectedProject.title}</h2>
            <p className="mt-2 text-stone-300">{selectedProject.location}</p>

            <div className={`mt-6 grid gap-4 ${selectedProject.afterImage ? 'md:grid-cols-2' : ''}`}>
              {selectedProject.beforeImage && (
                <div>
                  <h3 className="mb-2 text-sm font-semibold text-stone-200">
                    {selectedProject.afterImage ? 'Before' : 'Project Image'}
                  </h3>
                  <img
                    src={selectedProject.beforeImage}
                    alt={`${selectedProject.title} - ${selectedProject.afterImage ? 'Before' : 'Project'}`}
                    className="w-full rounded-lg"
                  />
                </div>
              )}

              {selectedProject.afterImage && (
                <div>
                  <h3 className="mb-2 text-sm font-semibold text-stone-200">After</h3>
                  <img
                    src={selectedProject.afterImage}
                    alt={`${selectedProject.title} - After`}
                    className="w-full rounded-lg"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}

