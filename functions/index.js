import { onDocumentCreated } from 'firebase-functions/v2/firestore'
import { defineSecret, defineString } from 'firebase-functions/params'
import { logger } from 'firebase-functions'
import nodemailer from 'nodemailer'

// Configuration (set in functions/.env, see functions/.env.example)
const NOTIFY_EMAIL = defineString('NOTIFY_EMAIL') // who receives the notifications
const SMTP_HOST = defineString('SMTP_HOST', { default: 'smtp.gmail.com' })
const SMTP_PORT = defineString('SMTP_PORT', { default: '465' })
const SMTP_USER = defineString('SMTP_USER')
// Stored in Cloud Secret Manager: firebase functions:secrets:set SMTP_PASS
const SMTP_PASS = defineSecret('SMTP_PASS')

const PROJECT_TYPES = {
  patio: 'Patio',
  'retaining-wall': 'Retaining Wall',
  walkway: 'Walkway',
  driveway: 'Driveway',
  'outdoor-living': 'Outdoor Living Space',
  landscaping: 'Landscaping',
  other: 'Other',
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

// Strip line breaks so user input can't inject extra mail headers.
function oneLine(value, max = 120) {
  return String(value ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, max)
}

function renderTable(rows) {
  const body = rows
    .filter(([, value]) => value !== undefined && value !== null && value !== '')
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:6px 12px;font-weight:bold;vertical-align:top;white-space:nowrap">${escapeHtml(label)}</td>
          <td style="padding:6px 12px;white-space:pre-wrap">${escapeHtml(value)}</td>
        </tr>`,
    )
    .join('')
  return `<table style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">${body}</table>`
}

function renderText(rows) {
  return rows
    .filter(([, value]) => value !== undefined && value !== null && value !== '')
    .map(([label, value]) => `${label}: ${value}`)
    .join('\n')
}

async function sendMail({ subject, rows, replyTo }) {
  const port = Number(SMTP_PORT.value() || 465)
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST.value() || 'smtp.gmail.com',
    port,
    secure: port === 465,
    auth: { user: SMTP_USER.value(), pass: SMTP_PASS.value() },
  })

  await transporter.sendMail({
    from: `"Ohio Hardscapes Website" <${SMTP_USER.value()}>`,
    to: NOTIFY_EMAIL.value(),
    replyTo,
    subject,
    text: renderText(rows),
    html: renderTable(rows),
  })
}

const triggerOptions = { secrets: [SMTP_PASS], retry: false }

// New contact form message -> email
export const emailOnNewContact = onDocumentCreated(
  { document: 'contacts/{id}', ...triggerOptions },
  async (event) => {
    const data = event.data?.data()
    if (!data) return

    const rows = [
      ['Name', data.name],
      ['Email', data.email],
      ['Phone', data.phone],
      ['Project type', PROJECT_TYPES[data.projectType] ?? data.projectType],
      ['Message', data.message],
      ['Received', data.timestamp?.toDate?.().toLocaleString('en-US', { timeZone: 'America/New_York' })],
    ]

    try {
      await sendMail({
        subject: `New contact message from ${oneLine(data.name)}`,
        rows,
        replyTo: data.email ? oneLine(data.email, 254) : undefined,
      })
      logger.info('Contact email sent', { id: event.params.id })
    } catch (error) {
      logger.error('Failed to send contact email', { id: event.params.id, error: error.message })
    }
  },
)

// New review/testimonial -> email
export const emailOnNewTestimonial = onDocumentCreated(
  { document: 'testimonials/{id}', ...triggerOptions },
  async (event) => {
    const data = event.data?.data()
    if (!data) return

    const rating = Math.max(0, Math.min(5, Number(data.rating) || 0))
    const rows = [
      ['Name', data.name],
      ['Rating', `${'★'.repeat(rating)}${'☆'.repeat(5 - rating)} (${rating}/5)`],
      ['Review', data.review],
      ['Status', data.approved ? 'Approved' : 'Pending approval (approve it in the Admin page)'],
      ['Received', data.timestamp?.toDate?.().toLocaleString('en-US', { timeZone: 'America/New_York' })],
    ]

    try {
      await sendMail({
        subject: `New ${rating}-star review from ${oneLine(data.name)}`,
        rows,
      })
      logger.info('Testimonial email sent', { id: event.params.id })
    } catch (error) {
      logger.error('Failed to send testimonial email', { id: event.params.id, error: error.message })
    }
  },
)
