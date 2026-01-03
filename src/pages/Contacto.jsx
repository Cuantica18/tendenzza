import styles from "./Contacto.module.css";

export default function Contacto() {

  const datosContacto = [
    {
      icono: "📱",
      titulo: "WhatsApp",
      contenido: "+51 987 654 321",
    },
    {
      icono: "✉️",
      titulo: "Email",
      contenido: "contacto@tendenzza.pe",
    },
    {
      icono: "📍",
      titulo: "Salón",
      contenido: (
        <>
          Av. Principal 123<br />
          Lima, Perú
        </>
      ),
    },
    {
      icono: "⏰",
      titulo: "Horario",
      contenido: (
        <>
          Lunes a Sábados<br />
          9:00 am – 8:00 pm
        </>
      ),
    },
    {
      icono: "☎️",
      titulo: "Teléfonos",
      contenido: (
        <>
          +51 987 654 321<br />
          +51 123 456 789
        </>
      ),
    },
  ];

  return (
    <section className={styles.contacto}>
      <h1>Contacto</h1>
      <p className={styles.subtitulo}>
        Estamos listos para atenderte. Escríbenos o visítanos 💗
      </p>

      <div className={styles.card}>
        {datosContacto.map((item, index) => (
          <div className={styles.item} key={index}>
            <span className={styles.icon}>{item.icono}</span>
            <h3>{item.titulo}</h3>
            <p>{item.contenido}</p>
          </div>
        ))}
      </div>
    </section>
   
  );
}
