import styles from "./Home.module.css";
import servicios from "../data/servicios";

import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1>Tendenzza Salón & Spa</h1>
          <p>
            Belleza, armonía y cuidado personal en un solo lugar.
            Descubre nuestros servicios especializados.
          </p>
          <Link to="/reserva" className={styles.btnPrimary}>
            Reservar Cita
          </Link>
        </div>
        


      </section>

      <section className={styles.servicios}>
        <h2>Servicios Destacados</h2>

        <div className={styles.grid}>
          {servicios.slice(0, 2).map((servicio) => (
          <div className={styles.card} key={servicio.id}>
            <img src={servicio.imagen} alt={servicio.nombre} />
            <h3>{servicio.nombre}</h3>
            <p>{servicio.descripcion}</p>
          </div>
        ))}
        </div>
      </section>
    </>
  );
}
