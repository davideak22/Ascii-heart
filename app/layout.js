import './globals.css'

export const metadata = {
  title: 'LOVE_SYSTEM.exe',
  description: 'Egy különös rendszerüzenet.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="hu">
      <body>{children}</body>
    </html>
  )
}
