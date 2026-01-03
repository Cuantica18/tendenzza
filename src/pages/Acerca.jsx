import styles from "./Acerca.module.css";

import salon from "../assets/salon.png";
import equipo1 from "../assets/equipo1.jpg";
import equipo2 from "../assets/equipo2.jpg";
import equipo3 from "../assets/equipo3.jpg";
import equipo4 from "../assets/equipo4.jpg";

export default function Acerca() {
  return (
    <section className={styles.acerca}>
      <h1 className={styles.title}>Acerca de Nosotros</h1>

      <div className={styles.contenido}>
        <div className={styles.texto}>
          <h2>Nuestra Historia</h2>
          <p>
            En <b>Tendenzza Salón & Spa</b> creemos que la belleza es una
            experiencia. Nacimos con el propósito de ofrecer un espacio donde
            cada persona se sienta cuidada, escuchada y renovada.
          </p>

          <h3>Misión</h3>
          <p>
            Brindar servicios de belleza y bienestar con altos estándares de
            calidad, atención personalizada y productos profesionales.
          </p>

          <h3>Visión</h3>
          <p>
            Ser un salón referente en estilo, innovación y confianza, creando
            experiencias memorables para cada cliente.
          </p>
        </div>

        <div className={styles.imagen}>
          <img src={salon} alt="Interior del salón Tendenzza" />
        </div>
      </div>

      <section className={styles.banner}>
        <div className={styles.bannerContent}>
          <h2>Un Espacio Hecho Para Ti</h2>
          <p>
            Queremos que cada visita a Tendenzza sea un momento de relajación,
            estilo y bienestar.
          </p>
        </div>
      </section>

      <section className={styles.equipo}>
        <h2 className={styles.equipoTitle}>Nuestro Equipo</h2>

        <div className={styles.equipoGrid}>
          <div className={styles.equipoCard}>
            <img src={equipo1} alt="Especialista en uñas" />
            <h3>Astrid Ismiño</h3>
            <p>Especialista en uñas</p>
          </div>

          <div className={styles.equipoCard}>
            <img src={equipo2} alt="Estilista profesional" />
            <h3>Christian Llanos</h3>
            <p>Estilista Profesional</p>
          </div>

          <div className={styles.equipoCard}>
            <img src={equipo3} alt="Lashista" />
            <h3>Alexander Suazo</h3>
            <p>Lashista & Brow Artist</p>
          </div>

          <div className={styles.equipoCard}>
            <img src={equipo4} alt="Masajista" />
            <h3>Leny Portocarrero</h3>
            <p>Masajista</p>
          </div>
        </div>
      </section>
    </section>
  );
}
