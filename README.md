# Durgesh Tiwari — Developer Portfolio

A modern, responsive personal developer portfolio built with **React.js**, **Tailwind CSS**, and **Lucide React**, designed for **Durgesh Tiwari** (MCA Student at Birla Institute of Technology, Mesra).

## Features

- Dark navy/black theme with cyan, blue, and purple accents and glassmorphism cards
- Sticky responsive navigation bar with active section tracking and mobile drawer
- Hero section with circular glowing profile frame, CTAs, and social links
- About Me, Technical Skills (no fake progress bars), Featured Projects (3 projects), Education timeline, Editable Achievements & Certifications placeholders, and Contact form
- Automatic visual placeholders for missing images showing exact `public/assets/...` paths
- Functional **Download Resume** button backed by `public/resume.pdf`

## Project Structure

```text
portfolio/
├── public/
│   ├── assets/
│   │   ├── README.md
│   │   ├── profile.jpg          # Add your profile photo here
│   │   ├── about.jpg            # Add your workspace / about photo here
│   │   ├── inventory.png        # Add Inventory Management System screenshot
│   │   ├── vendor-system.png    # Add Vendor Recommendation System screenshot
│   │   └── resume-screening.png # Add AI Resume Screening System screenshot
│   └── resume.pdf               # Replace with your actual PDF resume
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Achievements.jsx
│   │   ├── Contact.jsx
│   │   ├── Education.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── Projects.jsx
│   │   ├── SectionHeader.jsx
│   │   ├── Skills.jsx
│   │   ├── SmartImage.jsx
│   │   └── TechIcon.jsx
│   ├── data/
│   │   └── portfolioData.js     # Central configuration & editable content
│   ├── hooks/
│   │   └── useScrollReveal.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Running Locally in VS Code

1. Open the `portfolio` folder in VS Code.
2. Open the integrated terminal (`Ctrl + \``).
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open the local URL shown in the terminal (usually `http://localhost:5173`).

## Customization Guide

- **Personal Details, Links & Placeholders**: Edit `src/data/portfolioData.js` to update your email, LinkedIn URL, missing GitHub project URLs, achievements/certifications, and optional `formEndpoint` (e.g., Formspree or Web3Forms).
- **Images**: Place your images in `public/assets/` using the filenames listed above.
- **Resume**: Replace `public/resume.pdf` with your actual PDF resume.

## Building & Deploying (Vercel / Netlify)

- Build command: `npm run build`
- Output directory: `dist`
