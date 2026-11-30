# Eliška Gavačová — portfolio starter

A Next.js + Tailwind CSS portfolio starter built from the supplied project image archive and the project details shared in the planning conversation.

## Run locally

1. Install Node.js 20 or newer.
2. Open a terminal in this folder.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open http://localhost:3000.

## Where to edit content

Project content lives in `src/data/projects.ts`. Each project has its own detail page generated at `/projects/[slug]`. The six project cards are responsive: three columns on larger screens and one column on mobile.

## Images

Images are in `public/images`. They were copied from the supplied `Archive.zip`. The HEIC image in the KNAS Café folder could not be decoded in this environment, so the first KNAS image currently reuses the supplied JPEG. Replace `knas-cafe-1.jpg` when you have a JPG/PNG conversion of the HEIC image.

## CMS

This starter currently uses a simple local TypeScript data file so it can be previewed immediately. Sanity CMS is the next integration step; it requires creating a Sanity project and adding its project ID/dataset credentials. No credentials have been invented or embedded.

## Before publishing

- Replace the temporary monogram in the hero with your approved portrait photo.
- Confirm project descriptions, years and which image should be the lead image for each project.
- Convert/replace the KNAS Café HEIC image if you want to use it.
- Check the contact and external project links.
- Deploy to Vercel only after you have reviewed the local preview.

The original Wix site is not modified by this project.
