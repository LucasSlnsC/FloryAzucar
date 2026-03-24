import './globals.css'
import Navbar from '@/components/Navbar'
import { CartProvider } from '@/app/lib/store'

export const metadata = {
  title: 'Flor y Azúcar',
  description: 'Pastelería y panadería artesanal en La Cisterna',
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <CartProvider>
          <Navbar />
          {children}
        </CartProvider>
      </body>
    </html>
  )
}