'use client'

import { useCart } from '@/app/lib/store'
import styles from './ProductCard.module.css'

export default function ProductCard({ product }) {
  const { addItem } = useCart()

  return (
    <article className={styles.card}>
      <div className={styles.imageArea}>
        <span className={styles.emoji}>{product.emoji}</span>
      </div>

      <div className={styles.content}>
        <div className={styles.texts}>
          <h3 className={styles.title}>{product.name}</h3>
          <p className={styles.category}>{product.category}</p>
          <p className={styles.description}>{product.desc}</p>
        </div>

        <div className={styles.footer}>
          <span className={styles.price}>
            ${product.price.toLocaleString('es-CL')}
          </span>

          <button
            onClick={function () {
              addItem(product)
            }}
            className={styles.button}
          >
            Agregar
          </button>
        </div>
      </div>
    </article>
  )
}