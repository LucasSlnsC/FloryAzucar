'use client'

import Link from 'next/link'
import CartItem from '@/components/CartItem'
import { useCart } from '@/app/lib/store'
import styles from './page.module.css'

export default function CarritoPage() {
  const { items, total, clearCart } = useCart()

  const mensaje = encodeURIComponent(
    items.length > 0
      ? `Hola, quiero hacer este pedido:
${items
  .map(function (item) {
    return `- ${item.name} x${item.qty} = $${(item.price * item.qty).toLocaleString('es-CL')}`
  })
  .join('\n')}

Total: $${total.toLocaleString('es-CL')}`
      : 'Hola, quiero consultar por sus productos.'
  )

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <p className={styles.label}>Tu pedido</p>
            <h1 className={styles.title}>Carrito de compras</h1>
          </div>

          <Link href="/#carta" className={styles.backLink}>
            Seguir comprando
          </Link>
        </div>

        {items.length === 0 ? (
          <div className={styles.emptyState}>
            <div className={styles.emptyEmoji}>🛒</div>
            <h2 className={styles.emptyTitle}>Tu carrito está vacío</h2>
            <p className={styles.emptyText}>
              Agrega productos desde nuestra carta para comenzar tu pedido.
            </p>

            <Link href="/#carta" className={styles.emptyButton}>
              Ver productos
            </Link>
          </div>
        ) : (
          <div className={styles.grid}>
            <div className={styles.items}>
              {items.map(function (item) {
                return <CartItem key={item.id} item={item} />
              })}
            </div>

            <aside className={styles.summary}>
              <h2 className={styles.summaryTitle}>Resumen</h2>

              <div className={styles.summaryRows}>
                <div className={styles.row}>
                  <span>Productos</span>
                  <span>
                    {items.reduce(function (sum, i) {
                      return sum + i.qty
                    }, 0)}
                  </span>
                </div>

                <div className={styles.totalRow}>
                  <span>Total</span>
                  <span>${total.toLocaleString('es-CL')}</span>
                </div>
              </div>

              <a
                href={`https://wa.me/56900000000?text=${mensaje}`}
                target="_blank"
                rel="noreferrer"
                className={styles.primaryButton}
              >
                Finalizar por WhatsApp
              </a>

              <button onClick={clearCart} className={styles.secondaryButton}>
                Vaciar carrito
              </button>
            </aside>
          </div>
        )}
      </div>
    </main>
  )
}