import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

// IMPORT YOUR HEADER + FOOTER COMPONENTS
import Header from "../components/Header"
import Footer from "../components/Footer"

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Zara Foundation',
  description: 'NGO for elderly care, cow protection & education',
}

export default function RootLayout({ children }: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">

        <Header />   {/* Added HERE  ✓ */}

        {children}   {/* Every page loads inside this */}

        <Footer />   {/* Added HERE  ✓ */}

        <Analytics />
      </body>
    </html>
  )
}
