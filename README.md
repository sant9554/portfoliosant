# Sant Kumar Rajput — Developer Portfolio

A responsive React + Vite portfolio with your uploaded profile photograph.

## Run locally (Windows)

1. Install Node.js (LTS) if it is not already installed.
2. Extract this ZIP.
3. Open the extracted folder in VS Code.
4. Open the VS Code terminal and run:

```powershell
npm install
npm run dev
```

5. Open the local URL shown in the terminal (usually `http://localhost:5173`).

## Personalize before publishing

Open `src/siteData.js` and replace:
- `YOUR_EMAIL@example.com`
- `YOUR_GITHUB_USERNAME`
- `YOUR_LINKEDIN_PROFILE`

Review every project description and technology stack. Remove any project that is not ready to showcase, and add exact GitHub/live-demo URLs when available.

## Build for deployment

```powershell
npm run build
```

The production website is generated in the `dist` folder. You can deploy it to Vercel or Netlify.

## Notes

- The profile photo is stored at `public/images/profile.jpeg`.
- The portfolio does not claim project URLs, certifications, or achievements that have not been supplied.
- Project cards are presentation cards until repository/demo links are added.

## Contact form behavior

The contact form validates the fields and opens the visitor's default email app with the message prefilled. For direct website-to-inbox delivery without opening an email app, connect a form service (such as Formspree) or add a backend endpoint. Replace the placeholder email in `src/siteData.js` first.

## Resume download
Your resume is included as `public/resume.docx`. The hero section and navigation provide a direct download link.
