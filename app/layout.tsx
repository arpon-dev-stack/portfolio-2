import type { Metadata } from 'next';
import './globals.css';
import { ptSansCaption } from './ui/fonts';

export const metadata: Metadata = {
  title: {
    default: 'Arpon Das | MERN Stack Developer',
    template: '%s | Arpon Das',
  },
  description:
    'Portfolio of Arpon Das, a MERN stack developer building practical web applications with React, Node.js, Express, MongoDB and PostgreSQL.',
  openGraph: {
    title: 'Arpon Das | MERN Stack Developer',
    description: 'Building thoughtful, useful web experiences.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${ptSansCaption.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
