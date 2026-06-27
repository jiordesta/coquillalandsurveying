# Coquilla Surveying Services

A responsive landing page and client portal for a professional land surveying firm. Built with React, TypeScript, Tailwind CSS, and clean architecture principles.

## Features

- Warm, professional design inspired by community-focused retail aesthetics
- Fully responsive layout with mobile drawer navigation
- Interactive Google Calendar-style appointment scheduler
- Mock booking API with date/time slot selection and confirmation flow
- AI-generated hero, service, and footer imagery

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Architecture

```
src/
├── components/
│   ├── ui/           # Reusable UI primitives (Button, Card, Modal)
│   ├── layout/       # Header, Footer, Logo
│   ├── sections/     # Page sections (Hero, Services, Scheduler)
│   └── scheduling/   # Calendar widget, booking form, confirmation
├── constants/        # Static content and navigation config
├── hooks/            # useBookingScheduler, useMobileNav
├── services/         # Mock calendar API client
└── types/            # TypeScript interfaces
```

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** for build tooling
- **Tailwind CSS v4** for styling
- **Lucide React** for icons
