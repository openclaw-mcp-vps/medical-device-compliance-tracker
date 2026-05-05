import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Medical Device Compliance Tracker — Track FDA Requirements',
  description: 'Monitor FDA regulations, track compliance deadlines, and generate audit-ready documentation for medical device companies.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="2579e3fb-1160-4e16-90d0-f98c8b854f13"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  )
}
