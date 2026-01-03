import { Link } from "react-router-dom"
import { useEffect, useState } from "react"
import styles from "./Navbar.module.css"

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}>
      <div className={styles.container}>
        <div className={styles.logo}>Tendenzza</div>

        <ul className={styles.links}>
          <li className={styles.elementos}><Link to="/">Inicio</Link></li>
          <li className={styles.elementos}><Link to="/servicios">Servicios</Link></li>
          <li className={styles.elementos}><Link to="/promociones">Promociones</Link></li>
          <li className={styles.elementos}><Link to="/acerca">Acerca</Link></li>
          <li className={styles.elementos}><Link to="/contacto">Contacto</Link></li>
        </ul>
      </div>
    </nav>
  )
}


