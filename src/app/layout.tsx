import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Eliška Gavačová — Multimedia Designer', description: 'Portfolio of Eliška Gavačová, multimedia designer, UGC creator and content creator.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
