import type { Metadata } from 'next'
import { IBM_Plex_Mono } from 'next/font/google'
import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'

const ibmPlexMono = IBM_Plex_Mono({ 
  weight: ['400', '500', '600', '700'],
  subsets: ["latin"],
  variable: '--font-mono'
});

export const metadata: Metadata = {
  title: 'Houda Belhad | Software Engineer & Data Mining',
  description: 'Portfolio of Houda Belhad - Software Engineer specializing in Backend Development, Data Mining, and Machine Learning',
  icons: {
    icon: [
      {
        url: '/Gemini_Generated_Image_t8s0cqt8s0cqt8s0.png',
        type: 'image/png',
      },
    ],
    shortcut: ['/Gemini_Generated_Image_t8s0cqt8s0cqt8s0.png'],
    apple: ['/Gemini_Generated_Image_t8s0cqt8s0cqt8s0.png'],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={ibmPlexMono.variable} suppressHydrationWarning>
      <body className="font-mono antialiased bg-background text-foreground transition-colors duration-300">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
