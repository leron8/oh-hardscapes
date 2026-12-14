# Ohio Hardscapes

A React application for Ohio Hardscapes LLC, featuring Firebase integration for contact forms and project galleries.

## Features

- **Contact Form**: Saves submissions to Firestore
- **Project Gallery**: Displays before/after images from Firebase Storage
- **Responsive Design**: Built with Tailwind CSS
- **SEO Optimized**: Uses React Helmet for meta tags

## Firebase Setup

This app uses Firebase for data storage. The following collections and storage are used:

### Firestore Collections

#### `contacts`
Stores contact form submissions with the following structure:
```json
{
  "name": "string",
  "email": "string",
  "phone": "string (optional)",
  "projectType": "string (optional)",
  "message": "string",
  "timestamp": "firebase timestamp",
  "status": "new"
}
```

#### `projects`
Stores project information with the following structure:
```json
{
  "title": "string",
  "description": "string",
  "beforeImage": "string (Firebase Storage path)",
  "afterImage": "string (Firebase Storage path)"
}
```

### Firebase Storage

Images are stored in Firebase Storage with paths like:
- `projects/{projectId}/before.jpg`
- `projects/{projectId}/after.jpg`

## Email notifications

New contact messages (`contacts`) and reviews (`testimonials`) are emailed to the
site owner by two Cloud Functions in `functions/index.js`
(`emailOnNewContact`, `emailOnNewTestimonial`). They run when a new document is
created in Firestore and send the email over SMTP with nodemailer. Contact emails
use the customer's address as Reply-To, so you can answer directly.

> Cloud Functions require the Firebase **Blaze** (pay-as-you-go) plan. The free
> monthly quota covers a small business site comfortably.

### Setup

1. Install the functions dependencies:
   ```bash
   cd functions && npm install
   ```
2. Create `functions/.env` from `functions/.env.example` and set
   `NOTIFY_EMAIL` (who receives the emails) and the SMTP account
   (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`).
   With Gmail, enable 2-Step Verification and create an
   [App Password](https://myaccount.google.com/apppasswords).
3. Store the SMTP password as a secret (it is never committed):
   ```bash
   firebase functions:secrets:set SMTP_PASS
   ```
4. Deploy:
   ```bash
   firebase deploy --only functions
   ```

Logs: `firebase functions:log`.

## Development

```bash
npm install
npm run dev
```

## Building

```bash
npm run build
```

## Firebase Configuration

Update `src/lib/firebase.js` with your Firebase project configuration.
