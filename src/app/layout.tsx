import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Samba Siva Koki — Full Stack Engineer',
  description:
    'Full Stack Software Engineer with 3+ years building secure, scalable enterprise applications in Java, Spring Boot, and .NET.',
  keywords: ['Full Stack Engineer', 'Java', 'Spring Boot', '.NET', 'React', 'Samba Siva Reddy Koki'],
  authors: [{ name: 'Samba Siva Reddy Koki' }],
  openGraph: {
    title: 'Samba Siva Koki — Full Stack Engineer',
    description: 'Full Stack Engineer building enterprise-grade systems in Java, Spring Boot, and .NET.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  )
}
