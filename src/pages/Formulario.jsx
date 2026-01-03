import styles from "./Formulario.module.css";

export default function Formulario() {

  const handleSubmit = (e) => {
    e.preventDefault(); 
    alert("Registro enviado exitosamente !");
  };

  return (
    <section className={styles.reserva}>
      <h2 className={styles.titulo}>Reserva tu Cita</h2>

      <form className={styles.formulario} onSubmit={handleSubmit}>
        <div className={styles.grupo}>
          <label>Nombre</label>
          <input type="text" placeholder="Escribe tu nombre" required />
        </div>

        <div className={styles.grupo}>
          <label>Número de teléfono</label>
          <input type="tel" placeholder="12345678" required />
        </div>

        <div className={styles.grupo}>
          <label>Elige tu servicio</label>
          <select required>
            <option value="">Selecciona un servicio</option>
            <option>Manicure</option>
            <option>Pedicure</option>
            <option>Tratamientos Capilares</option>
            <option>Pestañas</option>
          </select>
        </div>

        <div className={styles.grupo}>
          <label>Elige tu local más cercano</label>
          <select required>
            <option value="">Selecciona un local</option>
            <option>San Martín</option>
            <option>Centro</option>
            <option>Sur</option>
          </select>
        </div>

        <button className={styles.boton} type="submit">
          Registrar
        </button>
      </form>

      <p className={styles.mensaje}>
        Te enviaremos un mensaje en la brevedad posible para tu correcta atención.
      </p>
    </section>
  );
}
