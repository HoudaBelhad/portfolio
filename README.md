# Houda Belhad Portfolio

A modern, animated personal portfolio built with Next.js, TypeScript, and Tailwind CSS.

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Framer Motion
- EmailJS (server-side via Next.js API route)

## Features

- Responsive portfolio UI
- Light and dark theme toggle
- EN/FR language switch
- Animated sections (Hero, About, Experience, Projects, Skills, Education, Contact)
- Terminal command palette with section navigation
- Contact form with secure server-side EmailJS integration

## Screenshots

### Profile Preview

![Profile](public/1753778624036.jpeg)

### Logo / Branding

![Logo](public/Gemini_Generated_Image_t8s0cqt8s0cqt8s0.png)

## Project Structure

- `app/` - Next.js app router pages, layout, API route
- `components/` - UI sections and reusable components
- `app/api/contact/route.ts` - Contact form backend endpoint
- `public/` - Static assets (images, CV, favicon)

## Getting Started

### 1) Install dependencies

```bash
npm install
```

### 2) Configure environment variables

Create `.env.local` in the project root:

```env
EMAILJS_SERVICE_ID=service_xxxxxxx
EMAILJS_TEMPLATE_ID=template_xxxxxxx
EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxxx
EMAILJS_PRIVATE_KEY=xxxxxxxxxxxxxxxx
CONTACT_TO_EMAIL=your-email@example.com
```

You can copy from `.env.example`.

### 3) Run development server

```bash
npm run dev
```

Open http://localhost:3000

### 4) Production build

```bash
npm run build
npm start
```

## Contact Form Notes

- The form submits to `POST /api/contact`.
- Credentials stay server-side (`EMAILJS_PRIVATE_KEY` is never exposed to the client).
- Keep `.env.local` private and never commit it.

## Deployment

Recommended: Vercel (free tier)

1. Push this repo to GitHub.
2. Import the project in Vercel.
3. Add the same environment variables in Vercel Project Settings.
4. Deploy.

Optional free domain options:

- Use default `*.vercel.app`
- Or attach a free subdomain provider (for example DuckDNS)

## License

This project is for personal portfolio use.
