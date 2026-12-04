import './globals.css'

export const metadata = {
  title: 'ASCII Heart',
  description: 'A red ASCII heart glowing on a black screen.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
