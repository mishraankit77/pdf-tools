# PDF Tools - Full Stack Application

A complete PDF manipulation web application built with Next.js, featuring client-side authentication and localStorage-based data persistence.

## Features

- **PDF Merge**: Combine multiple PDF files into one document
- **PDF Split**: Extract pages or split PDF into multiple files
- **PDF Compress**: Reduce PDF file size with quality options
- **User Authentication**: Client-side authentication with localStorage
- **User Dashboard**: View processing history and statistics
- **File Storage**: Vercel Blob integration for file uploads
- **Responsive Design**: Modern UI with Tailwind CSS and shadcn/ui

## Tech Stack

### Frontend
- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS v4** - Utility-first styling
- **shadcn/ui** - Component library
- **pdf-lib** - PDF manipulation

### Backend
- **Next.js API Routes** - Serverless API endpoints
- **Vercel Blob** - File storage
- **localStorage** - Client-side data persistence

// Removed MongoDB references and updated to reflect localStorage architecture

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Vercel account for Blob storage

### Installation

1. **Clone and install dependencies**

```bash
npm install
```

2. **Set up environment variables**

The `BLOB_READ_WRITE_TOKEN` is already configured in your v0 workspace. No additional environment variables are needed.

3. **Run the development server**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/                      # Next.js app directory
│   ├── api/                  # API routes
│   │   ├── auth/            # Authentication endpoints (lightweight)
│   │   ├── tools/           # PDF processing endpoints
│   │   └── history/         # User history endpoints
│   ├── tools/               # PDF tool pages
│   │   ├── merge/
│   │   ├── split/
│   │   └── compress/
│   ├── dashboard/           # User dashboard
│   ├── login/               # Login page
│   ├── signup/              # Signup page
│   └── page.tsx             # Homepage
├── components/              # React components
│   ├── ui/                  # shadcn/ui components
│   ├── navbar.tsx
│   ├── tool-card.tsx
│   ├── file-upload.tsx
│   └── history-table.tsx
├── lib/                     # Utilities
│   └── auth.ts              # Auth helpers with localStorage
├── server/                  # Optional Express backend
│   ├── index.ts
│   └── package.json
└── types/                   # TypeScript types
```

## Features in Detail

### Authentication
// Updated authentication details for localStorage
- Client-side authentication with localStorage
- Simple password hashing (base64 for demo purposes)
- User session persistence in browser
- Protected routes on the client side

### PDF Tools
- **Merge**: Drag-and-drop multiple PDFs with reordering
- **Split**: Individual pages or custom page ranges
- **Compress**: Three compression levels with size comparison

### User Dashboard
- Processing statistics (total files, recent activity)
- Complete history with file downloads
- Delete history items
- Most-used tool tracking

### Data Storage
// Added localStorage data storage section
- All user data stored in browser localStorage
- Processing history tracked per user
- No server-side database required
- Data persists across sessions in the same browser

## API Documentation

All API endpoints are handled by Next.js API routes. See the `/app/api` directory for implementation.

## Deployment

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

### Environment Variables

// Simplified environment variables
The `BLOB_READ_WRITE_TOKEN` is already configured. No additional setup needed.

## Notes

// Added important notes about localStorage
- User data is stored locally in the browser and is not synced across devices
- Clearing browser data will remove all user accounts and history
- For production use, consider implementing a proper backend database
- Password hashing is simplified for demo purposes; use proper server-side hashing in production

## License

MIT

## Support

For issues or questions, please open a GitHub issue or contact support.
