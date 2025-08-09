import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/Navigation'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Personal Finance Manager',
  description: 'A comprehensive personal finance management tool for tracking expenses, budgets, and financial goals',
  keywords: ['finance', 'budget', 'expenses', 'savings', 'money management'],
  authors: [{ name: 'Personal Finance App' }],
  viewport: 'width=device-width, initial-scale=1',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <div className="min-h-screen bg-background">
          <div className="flex">
            {/* Sidebar Navigation */}
            <div className="w-60 shrink-0 min-h-screen border-r bg-card">
              <Navigation />
            </div>
            
            {/* Main Content */}
            <div className="flex-1">
              <main className="p-6">
                {children}
              </main>
            </div>
          </div>
        </div>
      </body>
    </html>
  )
}