# Umesh Lade — Developer Portfolio

A professional, responsive portfolio built with React, Vite, Bootstrap 5 and Lucide icons.

## Requirements
- Node.js 18.18+ (Node 20 LTS recommended)
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Before publishing

1. Verify every project description against the actual repository README and source code.
2. Contact details are configured in `src/main.jsx`: `umeshlade87@gmail.com` and `https://www.linkedin.com/in/umesh-lade/`.
3. The current resume is included as `public/Umesh_Lade_Resume.docx` and linked from the hero section. Replace it when you update your CV.
4. Add verified employer names, job titles and dates in the Experience section.
5. Do not publish confidential client code, screenshots, banking data, patient data or employer information.
6. Consider removing repositories that are experiments or incomplete, and feature only work you can confidently explain in an interview.

## Deploy to Vercel

1. Push this project to a new GitHub repository (for example, `umeshlade-portfolio`).
2. Import that repository in Vercel.
3. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.
4. Deploy.

No environment variables are required for the starter version.
