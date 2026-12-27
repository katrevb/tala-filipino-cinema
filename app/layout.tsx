import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';
export const metadata: Metadata = {title:'TALA — Filipino Cinema Archive',description:'Discover Filipino actors, explore their filmographies, and keep a record of the films you watch.'};
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}<Analytics /></body></html>; }
