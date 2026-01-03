import styles from "./Promociones.module.css"

import promo1 from "../assets/promo1.jpg";
import promo2 from "../assets/promo2.jpg";
import promo3 from "../assets/promo3.jpg";

export default function Promociones() {
    const promociones = [
      {
        nombre: "20% Off Martes",
        descripcion: "Aprovecha descuentos en manicure y pedicure.",
        imagen: promo1,
      },
      {
        nombre: "2x1 Masajes",
        descripcion: "Relájate y comparte con quien quieras.",
        imagen: promo2,
      },
      {
        nombre: "Color + Corte",
        descripcion: "Renueva tu look con estilistas profesionales.",
        imagen: promo3
      }    
    ];
  return (

  <section className={styles.promociones}>
    <h3 className={styles.titulo}>Promociones Especiales</h3>

    <div className={styles.promocionList}>
      {promociones.map((promocion, index) => (
        <div className={styles.card} key={index}>
          <img
            src={promocion.imagen}
            alt={promocion.nombre}
            className={styles.imagen}
          />
          <h4>{promocion.nombre}</h4>
          <p>{promocion.descripcion}</p>
        </div>
      ))}
    </div>
  </section>
);


}
