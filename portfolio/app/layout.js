import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jakarta',
  display: 'swap',
})

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-jetbrains',
  display: 'swap',
})

export const metadata = {
  title: 'Ridmi Liyanage — QA & Frontend Engineer',
  description:
    'Portfolio of Ridmi Liyanage, a Software Engineering undergraduate specializing in Quality Assurance and Frontend Development, open to internship opportunities.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${jakarta.variable} ${jetbrains.variable}`}>
      <body className="font-body text-ink antialiased">{children}</body>
    </html>
  )
}
