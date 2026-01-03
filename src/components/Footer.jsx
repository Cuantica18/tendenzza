import styles from "./Footer.module.css";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>

        <div className={styles.brand}>
          <h3>Tendenzza</h3>
          <p>Salón & Spa</p>
        </div>

        <ul className={styles.links}>
          <li><Link to="/servicios">Servicios</Link></li>
          <li><Link to="/promociones">Promociones</Link></li>
          <li><Link to="/acerca">Acerca</Link></li>
          <li><Link to="/contacto">Contacto</Link></li>
        </ul>

        <div className={styles.copy}>
          © 2025 Tendenzza Salón & Spa<br />
          Todos los derechos reservados
        </div>

      </div>
    </footer>
  );
}
