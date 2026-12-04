# Pixora

**Upload once. Create for every platform.**

Pixora is a modern media optimization workspace for creators, marketers, and social media enthusiasts. Resize images, compress videos, and manage your media from one beautifully designed workspace.

**[Try Pixora →](https://trypixora.vercel.app/)**

![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)
![Status](https://img.shields.io/badge/Status-Beta-C2410C?style=flat-square)

## Features

### Social Studio

Upload an image and instantly resize it for seven popular social media formats.

| Platform | Dimensions |
|---|---|
| Instagram Square | 1080 × 1080 |
| Instagram Portrait | 1080 × 1350 |
| Instagram Reels / Stories | 1080 × 1920 |
| YouTube Thumbnail | 1280 × 720 |
| X / Twitter Post | 1200 × 675 |
| X / Twitter Header | 1500 × 500 |
| Facebook Cover | 820 × 312 |

- Live image previews
- Individual image downloads
- Download all seven formats in a single ZIP
- JPG, PNG and WEBP support

### Video Compression

- Cloud-based video optimization
- Automatic MP4 conversion
- Original and compressed file size comparison
- Download optimized videos
- Manage saved videos from your workspace

### Personal Workspace

- Secure account authentication
- Personal media library
- Monthly export tracking
- Storage usage monitoring
- Automatic monthly export limit resets
- Responsive desktop and mobile navigation

### Design

- Warm ivory, monochrome and burnt orange color palette
- Smooth micro-interactions
- Animated landing page
- Personalized geometric avatars
- Clean, responsive interface

## Technology Stack

| Category | Technology |
|---|---|
| Framework | Next.js |
| Language | TypeScript |
| Frontend | React |
| Styling | Tailwind CSS |
| Animations | Framer Motion and CSS |
| Authentication | Clerk |
| Database | Neon PostgreSQL |
| ORM | Prisma |
| Media processing | Cloudinary |
| Icons | Lucide React |
| Avatars | Palletface |
| Deployment | Vercel |

## Security and Reliability

Pixora implements multiple layers of application protection:

- Authenticated API endpoints
- User-scoped media access
- Signed Cloudinary uploads
- Unique upload identifiers
- Upload signature rate limiting
- Server-side file size and image resolution validation
- Transactional usage quota enforcement
- Database-level duplicate protection
- Protected cleanup endpoint for orphaned uploads and expired rate-limit records

## Beta Limits

Pixora currently offers a free beta workspace.

| Resource | Limit |
|---|---|
| Monthly exports | 10 |
| Total storage | 300 MB |
| Maximum image upload | 10 MB |
| Maximum video upload | 40 MB |
| Maximum image resolution | 25 megapixels |

## Getting Started

### Prerequisites

- Node.js 20.9 or later
- npm
- Clerk account
- Neon PostgreSQL database
- Cloudinary account

### Installation

Clone the repository:

```bash
git clone https://github.com/Shreyavaishya/firstsaasproject.git
cd firstsaasproject
```

Install dependencies:

```bash
npm install
```

### Environment Variables

Create a `.env.local` file in the project root:

```env
# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL=/home
NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL=/home

# Neon PostgreSQL
DATABASE_URL=
DATABASE_URL_POOL=

# Cloudinary
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

# Scheduled Cleanup
CRON_SECRET=
```

Never commit real environment variables or API secrets to version control.

### Database Setup

Generate the Prisma client and apply existing migrations to your configured database:

```bash
npx prisma generate
npx prisma migrate deploy
```

### Development

```bash
npm run dev
```

Open `http://localhost:3000`.

### Production Build

```bash
npx tsc --noEmit
npm run build
npm run start
```

## Project Structure

```text
firstsaasproject/
├── app/
│   ├── (app)/          # Authenticated workspace
│   ├── api/            # API endpoints
│   ├── globals.css     # Shared design system
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # Landing page
│   ├── robots.ts       # Search engine directives
│   └── sitemap.ts      # XML sitemap
├── components/         # Reusable UI components
├── lib/                # Database, uploads and security utilities
├── prisma/             # Database schema and migrations
├── public/             # Static assets
├── proxy.ts            # Authentication middleware
└── package.json
```

## Roadmap

- [x] Image resizing
- [x] Multi-platform ZIP exports
- [x] Video compression
- [x] Personal media library
- [x] Authentication
- [x] Usage limits
- [x] Responsive workspace
- [x] Upload rate limiting
- [x] SEO and sitemap configuration
- [ ] Custom domain
- [ ] Production authentication configuration
- [ ] Additional cloud-side upload restrictions
- [ ] Expanded security testing
- [ ] Improvements based on beta feedback

## Feedback

Pixora is currently in beta. Feedback, suggestions and bug reports are welcome through GitHub Issues.

## Live Website

**[trypixora.vercel.app](https://trypixora.vercel.app/)**

---

Built for creators who want to spend less time preparing media and more time creating.