import { useState } from 'react'

const restaurant = {
  name: 'CAFÉ DEL CENTRO HISTÓRICO TAPATÍO',
  phone: '33 3614 3996',
  whatsapp: '523336143996',
  address: 'C. Independencia 466, Zona Centro, 44100 Guadalajara, Jal.',
  rating: '4.5',
  price: '$100–200 por persona',
  mapsUrl:
    'https://www.google.com/maps/place/CAF%C3%89+DEL+CENTRO+HIST%C3%93RICO+TAPAT%C3%8DO/data=!4m7!3m6!1s0x8428b1e547c5942d:0xc4d2e9f32f7f8bbe!8m2!3d20.6781071!4d-103.3484929!16s%2Fg%2F1ptxs68vt!19sChIJLZTFR-WxKIQRvot_L_Pp0sQ?authuser=0&hl=es-419&rclk=1',
}

const whatsappText = encodeURIComponent(
  `Hola, me gustaría pedir información de ${restaurant.name}.`,
)
const whatsappUrl = `https://wa.me/${restaurant.whatsapp}?text=${whatsappText}`

const featuredItems = [
  {
    title: 'Café de casa',
    description: 'Una taza aromática para iniciar el día o pausar la tarde en el Centro Histórico.',
    image: '/galeria1.jpg',
    fallback: '☕',
  },
  {
    title: 'Frapé late',
    description: 'Cremoso, fresco y perfecto para caminar por Guadalajara con energía.',
    image: '/galeria2.jpg',
    fallback: '🥤',
  },
  {
    title: 'Pastel de chocolate',
    description: 'El antojo clásico para acompañar una buena charla, lectura o reunión casual.',
    image: '/galeria3.jpg',
    fallback: '🍰',
  },
]

const gallery = [
  { src: '/galeria1.jpg', alt: 'Café servido en mesa cálida' },
  { src: '/galeria2.jpg', alt: 'Bebidas frías y repostería de cafetería' },
  { src: '/galeria3.jpg', alt: 'Ambiente acogedor de café en el centro' },
]

const reviews = [
  'Excelente atención, muy rico el café y el pastel de chocolate.',
  'Buen café, pasteles excelentes y buena atención.',
  'Espacio cómodo para platicar, leer, trabajar o hacer una pausa sin prisas.',
]

function ImageWithFallback({ src, alt, className, fallback = '☕' }) {
  const [hasError, setHasError] = useState(false)

  if (hasError) {
    return (
      <div className={`${className} image-fallback`} role="img" aria-label={alt}>
        <span>{fallback}</span>
      </div>
    )
  }

  return <img className={className} src={src} alt={alt} loading="lazy" onError={() => setHasError(true)} />
}

function App() {
  return (
    <main className="site-shell">
      <header className="hero" id="inicio">
        <nav className="nav" aria-label="Navegación principal">
          <a className="brand" href="#inicio" aria-label="Ir al inicio">
            <ImageWithFallback src="/logo.png" alt={`Logo de ${restaurant.name}`} className="brand-logo" fallback="☕" />
            <span>{restaurant.name}</span>
          </a>
          <div className="nav-actions">
            <a href="#menu">Menú</a>
            <a href="#ubicacion">Ubicación</a>
            <a className="nav-cta" href={whatsappUrl} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
          </div>
        </nav>

        <section className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Cafetería en el Centro Histórico de Guadalajara</p>
            <h1>Café, repostería y ambiente acogedor para disfrutar el corazón tapatío.</h1>
            <p className="hero-text">
              Visita {restaurant.name}, un punto cálido para conversar, trabajar, leer o hacer una pausa con café,
              bebidas frías y postres cerca de los recorridos más icónicos del centro.
            </p>
            <div className="hero-badges" aria-label="Datos destacados">
              <span>★ {restaurant.rating} en Google</span>
              <span>{restaurant.price}</span>
              <span>Consumo en lugar y para llevar</span>
            </div>
            <div className="cta-row">
              <a className="btn btn-primary" href={whatsappUrl} target="_blank" rel="noreferrer">
                Pedir por WhatsApp
              </a>
              <a className="btn btn-secondary" href={restaurant.mapsUrl} target="_blank" rel="noreferrer">
                Abrir Google Maps
              </a>
            </div>
          </div>
          <div className="hero-card">
            <ImageWithFallback src="/hero.jpg" alt="Café y postre en mesa de cafetería" className="hero-image" fallback="☕" />
            <div className="floating-card">
              <strong>Ubicación céntrica</strong>
              <span>{restaurant.address}</span>
            </div>
          </div>
        </section>
      </header>

      <section className="section intro">
        <div>
          <p className="eyebrow">Rápido, confiable y listo para antojar</p>
          <h2>Tu próxima pausa de café en Zona Centro.</h2>
        </div>
        <p>
          Ideal para desayunar ligero, una tarde de charla, una reunión casual o un café para llevar mientras recorres
          Guadalajara. Si necesitas confirmar horario, disponibilidad o pedir recomendaciones, escríbenos.
        </p>
      </section>

      <section className="section" id="menu">
        <div className="section-heading">
          <p className="eyebrow">Menú destacado</p>
          <h2>Favoritos para acompañar tu visita</h2>
        </div>
        <div className="cards-grid">
          {featuredItems.map((item) => (
            <article className="product-card" key={item.title}>
              <ImageWithFallback src={item.image} alt={item.title} className="product-image" fallback={item.fallback} />
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section gallery-section">
        <div className="section-heading">
          <p className="eyebrow">Galería</p>
          <h2>Ambiente cálido, café y momentos para compartir</h2>
        </div>
        <div className="gallery-grid">
          {gallery.map((image, index) => (
            <ImageWithFallback key={image.src} src={image.src} alt={image.alt} className={`gallery-image gallery-${index + 1}`} fallback="☕" />
          ))}
        </div>
      </section>

      <section className="section story-section">
        <div className="story-card">
          <p className="eyebrow">Historia y experiencia</p>
          <h2>Un café con vibra familiar en una casona del centro.</h2>
          <p>
            {restaurant.name} conserva el encanto de los espacios tradicionales de Guadalajara: trato amable, mesas para
            conversar con calma y bebidas pensadas para quienes disfrutan un lugar sin prisa.
          </p>
        </div>
        <div className="trust-card">
          <span className="rating">★ {restaurant.rating}</span>
          <p>Calificación destacada por visitantes que buscan buen sabor, atención amable y ambiente bohemio.</p>
        </div>
      </section>

      <section className="section reviews-section">
        <div className="section-heading">
          <p className="eyebrow">Reseñas y confianza</p>
          <h2>Lo que más valoran quienes nos visitan</h2>
        </div>
        <div className="reviews-grid">
          {reviews.map((review) => (
            <blockquote key={review}>
              <span>★★★★★</span>
              <p>“{review}”</p>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="section location-section" id="ubicacion">
        <div>
          <p className="eyebrow">Ubicación y contacto</p>
          <h2>Estamos en C. Independencia 466, Zona Centro.</h2>
          <p>
            Abre Google Maps para llegar fácilmente o envía un WhatsApp para confirmar horarios y recomendaciones del día.
          </p>
          <ul className="contact-list">
            <li><strong>Teléfono:</strong> {restaurant.phone}</li>
            <li><strong>Dirección:</strong> {restaurant.address}</li>
            <li><strong>Horario:</strong> Confirma el horario actualizado antes de visitarnos.</li>
          </ul>
          <div className="cta-row">
            <a className="btn btn-primary" href={whatsappUrl} target="_blank" rel="noreferrer">Contactar por WhatsApp</a>
            <a className="btn btn-secondary" href={restaurant.mapsUrl} target="_blank" rel="noreferrer">Cómo llegar</a>
          </div>
        </div>
        <a className="map-card" href={restaurant.mapsUrl} target="_blank" rel="noreferrer" aria-label="Abrir ubicación en Google Maps">
          <span>📍</span>
          <strong>Ver ruta en Google Maps</strong>
          <small>Centro Histórico de Guadalajara</small>
        </a>
      </section>

      <section className="final-cta">
        <p className="eyebrow">¿Listo para un café?</p>
        <h2>Haz clic y planea tu visita a {restaurant.name}.</h2>
        <a className="btn btn-primary" href={whatsappUrl} target="_blank" rel="noreferrer">Escribir ahora por WhatsApp</a>
      </section>

      <a className="whatsapp-float" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Enviar WhatsApp">
        <span>WhatsApp</span>
      </a>
    </main>
  )
}

export default App
