'use client'

import { useMemo, useState } from 'react'
import ProductCard from '@/components/ProductCard'
import { categorias, productos } from '@/data/products'
import styles from './page.module.css'

export default function Home() {
  const [categoria, setCategoria] = useState('Todo')
  const [busqueda, setBusqueda] = useState('')

  const filtrados = useMemo(function () {
    return productos.filter(function (p) {
      const matchCategoria = categoria === 'Todo' || p.category === categoria
      const matchBusqueda = p.name.toLowerCase().includes(busqueda.toLowerCase())
      return matchCategoria && matchBusqueda
    })
  }, [categoria, busqueda])

  return (
    <main className={styles.main}>
      <section className={styles.topBar}>
        <div className={styles.container}>
          <div className={styles.topBarInner}>
            <div className={styles.location}>
              <span className={styles.dot}></span>
              <span>
                Retiro en tienda — <strong>Dos Ote 8673, La Cisterna</strong>
              </span>
            </div>
            <span className={styles.open}>Abierto hoy</span>
          </div>
        </div>
      </section>

      <section className={styles.hero}>
        <div className={`${styles.container} ${styles.heroGrid}`}>
          <div className={styles.heroText}>
            <h1 className={styles.heroTitle}>
              Hecho con amor,
              <span> listo para ti</span>
            </h1>

            <p className={styles.heroParagraph}>
              Pasteles, panes y tortas artesanales. Pide en línea y retira cuando quieras.
            </p>

            <div className={styles.heroButtons}>
              <a href="#contacto" className={styles.primaryBtn}>Hacer pedido</a>
              <a href="#carta" className={styles.secondaryBtn}>Ver carta</a>
            </div>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.heroCircle}>🎂</div>
          </div>
        </div>
      </section>

      <section id="carta" className={styles.catalogSection}>
        <div className={styles.container}>
          <div className={styles.catalogHeader}>
            <h2 className={styles.sectionTitle}>¿Qué buscas?</h2>

            <div className={styles.categories}>
              {categorias.map(function (cat) {
                return (
                  <button
                    key={cat}
                    onClick={function () {
                      setCategoria(cat)
                    }}
                    className={
                      categoria === cat ? styles.categoryActive : styles.categoryButton
                    }
                  >
                    {cat}
                  </button>
                )
              })}
            </div>

            <div className={styles.searchWrap}>
              <input
                type="text"
                placeholder="Buscar producto..."
                value={busqueda}
                onChange={function (e) {
                  setBusqueda(e.target.value)
                }}
                className={styles.searchInput}
              />
            </div>
          </div>

          <div className={styles.productsHeader}>
            <h3 className={styles.productsTitle}>Más pedidos</h3>
            <a href="#contacto" className={styles.viewAll}>Ver todo →</a>
          </div>

          {filtrados.length === 0 ? (
            <div className={styles.emptyBox}>
              No encontramos productos con esa búsqueda.
            </div>
          ) : (
            <div className={styles.productsGrid}>
              {filtrados.map(function (producto) {
                return <ProductCard key={producto.id} product={producto} />
              })}
            </div>
          )}
        </div>
      </section>

      <section id="nosotros" className={styles.aboutSection}>
        <div className={styles.container}>
          <div className={styles.aboutBox}>
            <div className={styles.aboutGrid}>
              <div className={styles.aboutMain}>
                <p className={styles.label}>Nosotros</p>
                <h2 className={styles.aboutTitle}>Tradición artesanal con sabor casero</h2>
                <p className={styles.aboutText}>
                  En Flor y Azúcar elaboramos productos frescos con ingredientes seleccionados,
                  cuidando cada detalle para que cada pedido se sienta especial.
                </p>
              </div>

              <div className={styles.featuresGrid}>
                <div className={styles.featureCardWhite}>
                  <div className={styles.featureIcon}>🍰</div>
                  <h3 className={styles.featureTitlePink}>Pasteles frescos</h3>
                  <p className={styles.featureText}>Preparados diariamente con dedicación y cariño.</p>
                </div>

                <div className={styles.featureCardBeige}>
                  <div className={styles.featureIcon}>🥖</div>
                  <h3 className={styles.featureTitleBrown}>Pan artesanal</h3>
                  <p className={styles.featureText}>Texturas y sabores clásicos para cada mañana.</p>
                </div>

                <div className={styles.featureCardWhite}>
                  <div className={styles.featureIcon}>🎉</div>
                  <h3 className={styles.featureTitlePink}>Pedidos especiales</h3>
                  <p className={styles.featureText}>Opciones para cumpleaños y celebraciones únicas.</p>
                </div>

                <div className={styles.featureCardBeige}>
                  <div className={styles.featureIcon}>💗</div>
                  <h3 className={styles.featureTitleBrown}>Hecho con amor</h3>
                  <p className={styles.featureText}>Cada producto busca entregar una experiencia cálida.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contacto" className={styles.contactSection}>
        <div className={styles.container}>
          <div className={styles.contactBox}>
            <div className={styles.contactGrid}>
              <div className={styles.contactInfo}>
                <p className={styles.label}>Contacto</p>
                <h2 className={styles.contactTitle}>Haz tu pedido o consulta</h2>
                <p className={styles.contactText}>
                  ¿Quieres encargar una torta, consultar stock o pedir información?
                  Escríbenos y te responderemos a la brevedad.
                </p>

                <div className={styles.contactData}>
                  <p><strong>Dirección:</strong> Dos Ote 8673, La Cisterna</p>
                  <p><strong>WhatsApp:</strong> +56 9 0000 0000</p>
                  <p><strong>Horario:</strong> Lunes a sábado, 09:00 a 19:00</p>
                </div>
              </div>

              <div className={styles.whatsappCard}>
                <h3 className={styles.whatsappTitle}>Pide por WhatsApp</h3>
                <p className={styles.whatsappText}>
                  Envíanos tu pedido con el producto que quieres, la cantidad y la fecha de retiro.
                </p>

                <a
                  href="https://wa.me/56900000000?text=Hola,%20quiero%20hacer%20un%20pedido%20en%20Flor%20y%20Azúcar"
                  target="_blank"
                  rel="noreferrer"
                  className={styles.whatsappButton}
                >
                  Escribir ahora
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}