'use client'

import Link from 'next/link'
import { useCart } from '@/app/lib/store'
import styles from './Navbar.module.css'

export default function Navbar() {
  const { count } = useCart()

  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <Link href="/" className={styles.brand}>
          <span className={styles.logo}>Flor y Azúcar</span>
          <span className={styles.subtitle}>PASTELERÍA · PANADERÍA</span>
        </Link>

        <div className={styles.links}>
          <a href="/#carta" className={styles.link}>Carta</a>
          <a href="/#nosotros" className={styles.link}>Nosotros</a>
          <a href="/#contacto" className={styles.link}>Contacto</a>
        </div>

        <Link href="/carrito" className={styles.cart}>
          <span className={styles.cartIcon}>🛍️</span>
          <span>Carrito</span>
          <span suppressHydrationWarning className={styles.badge}>
            {count}
          </span>
        </Link>
      </nav>
    </header>
  )
}