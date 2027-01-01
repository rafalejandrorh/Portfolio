import profilePhoto from "../assets/profilePhoto.png";
import environments from "./environments";

const ABOUTME = {
  description: `Me llamo ${environments.fullNameDeveloper} y soy Desarrollador de Software. Diseño e implemento backends, APIs e integraciones para sistemas que necesitan ser estables, seguros y mantenibles. Trabajo principalmente con PHP y Node.js, y en los últimos años también he coordinado equipos, revisado arquitectura y acompañado entregas en producción.`,
  details: [
    "Más de 4 años construyendo software para instituciones, aseguradoras y productos transaccionales.",
    "Especialidad en Laravel, Symfony, CodeIgniter, Express y NestJS.",
    "Experiencia en microservicios, seguridad de aplicaciones, Scrum y liderazgo técnico dentro del desarrollo.",
  ],
  image: profilePhoto,
  imageAlt: `Foto de ${environments.fullNameDeveloper}, Desarrollador de Software`,
};

export default ABOUTME;
