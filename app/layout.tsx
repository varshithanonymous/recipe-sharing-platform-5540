import './globals.css'
import { Providers } from './providers'

export const metadata = {
  title: 'Recipe Sharing Platform - Full-Stack Application',
  description: 'High-end full-stack application with authentication and database integration',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}