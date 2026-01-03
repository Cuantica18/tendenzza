import manicure from "../assets/manicure.jpg";
import pedicure from "../assets/pedicure.png";
import tratamientos from "../assets/tratamientos.jpg";
import pestanas from "../assets/pestanas.jpg";

const servicios = [
  {
    id: 1,
    nombre: "Manicure",
    precio: 25,
    descripcion: "Cuidado y esmaltado profesional para tus manos.",
    imagen: manicure,
  },
  {
    id: 2,
    nombre: "Pedicure",
    precio: 25,
    descripcion: "Relajación y estética completa para tus pies.",
    imagen: pedicure,
  },
  {
    id: 3,
    nombre: "Tratamientos Capilares",
    precio: 30,
    descripcion: "Hidratación, nutrición y reparación para tu cabello.",
    imagen: tratamientos,
  },
  {
    id: 4,
    nombre: "Pestañas",
    precio: 25,
    descripcion: "Extensiones y lifting para realzar tu mirada.",
    imagen: pestanas,
  },
];

export default servicios;