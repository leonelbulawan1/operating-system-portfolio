import type { Metadata } from 'next'
import '@fontsource-variable/dm-sans'
import './globals.css'
import Header from './components/Layout/Header'
import { ThemeProvider } from 'next-themes'
import Footer from './components/Layout/Footer'
import ScrollToTop from './components/ScrollToTop'

export const metadata: Metadata = {
  title: 'Operating Systems Portfolio | Leonel C. Bulawan',
  description:
    'Portfolio of progress assessments, assignments and laboratory activities in CS 412 Operating Systems.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='en' suppressHydrationWarning>
      <body className='antialiased dark:bg-darkmode'>
        <ThemeProvider attribute='class' enableSystem={false} defaultTheme='light'>
          <Header />
          {children}
          <Footer />
          <ScrollToTop />
        </ThemeProvider>
      </body>
    </html>
  )
}
