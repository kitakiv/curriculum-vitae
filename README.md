# Curriculum Vitae — Frontend

# Deoloy

[Deploy link](https://curriculum-vitae-p6ri-kappa.vercel.app/)

A personal portfolio and CV application built with Next.js 16, featuring 3D animations, an admin dashboard, Google OAuth, and a GraphQL backend integration.

---

## Tech Stack

| Category | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS, MUI |
| 3D | Three.js, React Three Fiber, Drei |
| Animation | GSAP, ScrollTrigger |
| State | Redux Toolkit |
| GraphQL | GraphQL Codegen, typed document nodes |
| Auth | JWT (httpOnly cookies), Google OAuth |
| Forms | Formik, Yup |
| Deployment | Vercel |

---

## Features

- **Portfolio sections** — About Me, Projects, Tech Stack, Experience, Photo Gallery
- **3D butterfly** — animated GSAP scroll-driven butterfly model
- **3D robot** — interactive Three.js robot in the experience section
- **Admin dashboard** — full CRUD for all resources (projects, certificates, tech stacks, roles, users, sliders)
- **Authentication** — JWT login/signup, Google OAuth, email verification, forgot/reset password
- **Themes** — light, dark, blue themes via CSS variables
- **Liquid glass UI** — custom glassmorphism component system
- **Parallel routes** — modal intercepting routes for certificate preview

---

## Project Structure

```
src/
├── app/                  # Next.js App Router pages
│   ├── admin/dashboard/  # Admin panel with parallel routes
│   ├── login/            # Login page
│   ├── signup/           # Signup page
│   ├── password/         # Forgot / reset / change password
│   ├── profile/          # User profile page
│   └── @model/           # Parallel route for modals
├── components/           # UI components
│   ├── 3D/               # Three.js butterfly and robot
│   ├── admin/            # Admin CRUD forms and tables
│   ├── header/           # Header with auth buttons
│   ├── footer/           # Footer with contacts
│   ├── experience/       # Certificate cards + timeline
│   ├── projects/         # Project cards + slider
│   ├── techstack/        # Tech stack grid
│   └── loader/           # Skeletons and loading states
├── actions/              # Next.js server actions
├── query/                # GraphQL query functions
├── graphql/              # GraphQL document nodes
├── gql/                  # Generated GraphQL types (codegen)
├── lib/                  # API client, auth helpers, error handler
├── store/                # Redux store and slices
├── features/             # Redux slices (theme, form, position)
├── variables/            # Static config and constants
└── styles/               # Global CSS, Tailwind, liquid glass
```

---

## Getting Started

### Prerequisites

- Node.js 20+
- Running backend (see `backend-cv/`)

### Installation

```bash
cd frontend-cv
npm install
```

### Environment Variables

Copy the example env file:

```bash
cp .example.env .env
```

Fill in the values:

```env
BACKEND_URL=http://localhost:4000
NEXT_PUBLIC_BACKEND_URL=http://localhost:4000/google/login
NODE_ENV=development
CLIENT_GOOGLE_ID=your-google-client-id
CLIENT_GOOGLE_SECRET=your-google-client-secret
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## GraphQL Codegen

Types are auto-generated from the backend schema. After any backend schema change run:

```bash
npm run codegen
```

This regenerates `src/gql/graphql.ts` with fully typed mutations and queries.

---

## Admin Dashboard

Available at `/admin/dashboard` — requires a user with admin role.

Manages:
- Projects
- Certificates
- Tech Stacks & Categories
- Sliders
- Contacts
- Profile
- Users & Roles

---

## Authentication Flow

1. User signs up → verification email sent
2. User verifies email → account activated
3. Login → JWT access token stored in httpOnly cookie
4. Access token expires → auto-refresh via refresh token
5. Google OAuth → redirect to `/google/login` on backend

---

## Deployment

Deployed on **Vercel** — automatic deployments on push to `main`.

Set these environment variables in Vercel dashboard:

| Variable | Description |
|---|---|
| `BACKEND_URL` | EC2 backend URL |
| `NEXT_PUBLIC_BACKEND_URL` | Public backend URL for Google OAuth |
| `CLIENT_GOOGLE_ID` | Google OAuth client ID |
| `CLIENT_GOOGLE_SECRET` | Google OAuth client secret |
| `NODE_ENV` | `production` |

---

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server with Turbopack |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run codegen` | Regenerate GraphQL types |
