# Swaroop portfolio

Use Node 22.12+ or 24. Run `npm ci`, then `npm run dev`. Run `npm run build` to generate dist. Preview with `npx vite preview`.

## Publishing on Vercel

Import the extracted project from a Git repository in Vercel or run `npx vercel --prod` in this directory while signed in. Use the Vite preset, npm run build and dist. The Vercel build automatically writes your production domain into robots.txt and sitemap.xml.

## Content and delivery

Edit data.ts. Contact information and the downloadable PDF are configured from the supplied résumé. With email only the form opens an email draft. To enable direct submission set VITE_CONTACT_ENDPOINT in Vercel and rebuild. Use an HTTPS form handler that supports cross-origin JSON POST with name, email, subject and message, returns 2xx on success and handles server validation and spam protection. This URL is public. Never embed secrets. With neither option the button copies a draft.

Project fields in order are name, category, status, stack, objective, problem, architecture, contribution, takeaway, optional source URL and optional demo URL. The featured selection is in Archive in main.tsx. The older profile contains duplicate disaster submissions, grouped under the original dashboard. Threat Analyzer and JobPilot use supplied descriptions. No distinct authorship was established for the ThreatIQX fork. 

## Explorer

Open /#explorer for the guided project tour, project deck and skill globe. The default route opens Recruiter mode. The portrait projects the supplied 413 × 531 photo over a front surface with estimated depth and a limited horizontal turn. The signed byte grid in public/depth.bin has 83 columns and 107 rows, spaced five pixels apart, derived locally from MediaPipe facial landmarks. The photo and matching grid are included in the build, so any visitor with site access can download them. Replace both assets together if the portrait changes.

Recognition.tsx uses milestones in data.ts. Use the exact project title as the related field to enable navigation between projects and recognition. Team results are distinct from participation.

## Animated guide

Tour.tsx is shared by both modes. The 80 rendered WebP frames and the optional WebGL model in public/guide come from the same Blender animation. Frames 1–40 point toward the desktop panel. Frames 41–80 point down toward the stacked mobile content. Studio rendering is the default. On devices with WebGL2, select Live 3D for pointer-responsive viewing. Reduced motion skips transitions. The editable Blender scene is tools/Presenter.blend. To regenerate from the procedural model with Blender 4.3 on Linux run `EXPORT=1 blender -b -P tools/presenter.py -- $(seq 1 80)` from the project root. This replaces the Blender file, GLB and frames.

The selected qualifications come from the supplied PDF. The shared Drive folder showed earlier résumé versions only. No individual credential URLs were supplied. Verify these before adding certificate links. The PDF, telephone number, email address and portrait are visible to anyone granted site access.
