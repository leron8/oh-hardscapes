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
