import type { Metadata } from 'next'
import { Toaster } from 'react-hot-toast'
import './globals.css'

export const metadata: Metadata = {
  title: 'Cloudkyo Solutions Pvt Ltd | Cloud & Software Development – Hyderabad',
  description: 'Cloudkyo Solutions – premium cloud, DevOps, and software development from Hyderabad. AWS, Azure, GCP specialists.',
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="shortcut icon" href="/favicon.svg" />
      </head>
      <body suppressHydrationWarning>
        {children}
        <Toaster position="bottom-right"
          toastOptions={{ style: { background:'#0a2463', color:'#fff', border:'1px solid #1565c0', fontFamily:'DM Sans,sans-serif' } }} />
      </body>
    </html>
  )
}
