import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
   variable: '--font-inter',
   display: 'swap',
   subsets: ['latin'],
})

export const metadata: Metadata = {
   title: 'Notus: Build and Manage AI-Driven Agentic Workflows',
   description:
      'Notus is a platform to easily create, orchestrate, and manage complex AI-powered workflows leveraging multiple agentic models. Build, connect, and monitor agent-driven tasks with an intuitive interface designed for flexibility and control.',
}

export default function RootLayout({
   children,
}: Readonly<{
   children: React.ReactNode
}>) {
   return (
      <html lang="en">
         <body className={`${inter.variable} antialiased`}>{children}</body>
      </html>
   )
}
