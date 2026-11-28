import { existsSync } from 'node:fs';

/** Identity and links: the single place to update contact details. */
export const site = {
  name: 'Samvit Kundapur',
  title: 'Samvit Kundapur',
  description:
    'Samvit Kundapur is a computer science student at UC San Diego working on software, AI and machine learning engineering.',
  email: 'skundapur@ucsd.edu',
  github: 'https://github.com/samvit-k',
  linkedin: 'https://www.linkedin.com/in/samvit-kundapur',
};

/** Prefixes a root-relative path with Astro's `base` (empty when served from the domain root). */
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (path: string) => `${base}${path}`;

/** The résumé PDF is optional: the download link only appears when public/resume.pdf exists. */
export const resumePdf = existsSync('public/resume.pdf') ? url('/resume.pdf') : null;
if (!resumePdf) console.warn('[site] public/resume.pdf not found; the PDF download link is hidden.');
