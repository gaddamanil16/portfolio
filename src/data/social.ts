/** ✏️  Links. Leave `url` empty ('') to hide an entry. */
export interface SocialLink {
  key: string; // used as the JSON key in the package.json view
  label: string;
  url: string;
}

export const social: SocialLink[] = [
  { key: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/anil-gaddam/' },
  { key: 'medium', label: 'Medium', url: 'https://medium.com/@anilgaddamatwork' },
  { key: 'youtube', label: 'YouTube', url: 'https://www.youtube.com/@techtacticswith_ag' },
  { key: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/techtacticswithag/' },
  { key: 'email', label: 'Email', url: 'mailto:anilgaddamatwork@gmail.com' },
  { key: 'resume', label: 'Résumé (PDF)', url: '/resume.pdf' },
  { key: 'github', label: 'GitHub', url: '' }, // TODO: add GitHub profile URL (hidden while empty)
];
