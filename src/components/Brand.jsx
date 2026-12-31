import { Linkedin } from 'lucide-react';
import { siGithub, siInstagram, siTiktok } from 'simple-icons';

export const Glyph = ({ icon, size = 18 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true"><path d={icon.path} /></svg>
);
export const SOCIALS = [
  { key: 'linkedin', name: 'LinkedIn', bg: '#0A66C2', icon: <Linkedin size={18} /> },
  { key: 'instagram', name: 'Instagram', bg: 'linear-gradient(45deg,#F58529,#DD2A7B,#8134AF)', icon: <Glyph icon={siInstagram} /> },
  { key: 'github', name: 'GitHub', bg: '#181717', icon: <Glyph icon={siGithub} /> },
  { key: 'tiktok', name: 'TikTok', bg: '#000', icon: <Glyph icon={siTiktok} /> },
];
