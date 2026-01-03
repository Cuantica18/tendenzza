import styles from "./Servicios.module.css";
import servicios from "../data/servicios";

export default function Servicios() {
  return (
    
    <section className={styles.servicios}>
      <div className={styles.contenedor}>
        <h3 className={styles.titulo}>Nuestros Servicios</h3>

      <div className={styles.cards}>
        {servicios.map((servicio) => (
          <div className={styles.card} key={servicio.id}>
            <img
              src={servicio.imagen}
              alt={servicio.nombre}
              className={styles.imagen}
            />

            <h4 className={styles.nombre}>{servicio.nombre}</h4>
            <span className={styles.precio}>S/.{servicio.precio}</span>
            <p className={styles.descripcion}>
              {servicio.descripcion}
            </p>      
          </div>
        ))}
      </div>
      </div>
    </section>
    
  );
}


