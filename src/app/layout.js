import './globals.css'
import Navbar from '@/components/Navbar'

export const metadata = {
  title: 'OfficeRide',
  description: 'Carpooling for colleagues',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  )
}
