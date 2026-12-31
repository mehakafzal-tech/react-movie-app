import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import NavigationHeader from '../components/NavigationHeader'
import { FavouritesProvider } from '../context/FavouritesContext'
import './globals.css'

export const metadata: Metadata = {
  title: 'Movie Website',
  description: 'Movie website built with Next.js.',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <FavouritesProvider>
          <NavigationHeader />
          {children}
        </FavouritesProvider>
      </body>
    </html>
  )
}
