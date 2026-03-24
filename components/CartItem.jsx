'use client'

import { useCart } from '@/app/lib/store'
import styles from './CartItem.module.css'

export default function CartItem({ item }) {
  const { changeQty, removeItem } = useCart()

  return (
    <article className={styles.card}>
      <div className={styles.emojiArea}>{item.emoji}</div>

      <div className={styles.info}>
        <h3 className={styles.title}>{item.name}</h3>
        <p className={styles.description}>{item.desc}</p>
        <p className={styles.price}>
          ${item.price.toLocaleString('es-CL')} c/u
        </p>
      </div>

      <div className={styles.actions}>
        <div className={styles.qtyBox}>
          <button
            onClick={function () {
              changeQty(item.id, -1)
            }}
            className={styles.qtyButton}
          >
            -
          </button>

          <span className={styles.qty}>{item.qty}</span>

          <button
            onClick={function () {
              changeQty(item.id, 1)
            }}
            className={styles.qtyButton}
          >
            +
          </button>
        </div>

        <button
          onClick={function () {
            removeItem(item.id)
          }}
          className={styles.remove}
        >
          Eliminar
        </button>
      </div>
    </article>
  )
}