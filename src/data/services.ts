import DataTechnologies from "./technologies";
import type { Service } from "./types";

const SERVICES: Service[] = [
  {
    title: "Desarrollo de aplicaciones y APIs",
    problem:
      "Cuando un proceso de negocio sigue en hojas de cálculo, sistemas aislados o flujos manuales, el software tiene que ordenar la operación.",
    deliverable:
      "Aplicaciones web, APIs REST o SOAP y paneles de gestión listos para operar, documentar e integrar.",
    tags: [
      DataTechnologies.Laravel,
      DataTechnologies.Symfony,
      DataTechnologies.NestJS,
      DataTechnologies.Express,
      DataTechnologies.Angular,
      DataTechnologies.Vue
    ],
  },
  {
    title: "Arquitectura e integraciones",
    problem:
      "Los sistemas crecen y empiezan a necesitar comunicación estable entre servicios, aliados y plataformas de terceros.",
    deliverable:
      "Diseño e implementación de microservicios, mensajería, gateways e integraciones con servicios externos.",
    tags: [
      DataTechnologies.RabbitMQ,
      DataTechnologies.Redis,
      DataTechnologies.PostgreSQL
    ],
  },
  {
    title: "Seguridad en el desarrollo",
    problem:
      "Autenticación débil, datos sensibles expuestos o falta de trazabilidad convierten una aplicación en un riesgo.",
    deliverable:
      "Controles de acceso, 2FA, cifrado, buenas prácticas OWASP y trazabilidad dentro del ciclo de desarrollo.",
    tags: [
      DataTechnologies.Laravel,
      DataTechnologies.Symfony,
      DataTechnologies.NestJS,
    ],
  },
  {
    title: "Modernización y despliegue",
    problem:
      "Un monolito difícil de desplegar o de escalar frena nuevas entregas y aumenta el riesgo operativo.",
    deliverable:
      "Desacople gradual, contenedores, colas, caché y despliegue de servicios con Docker y Kubernetes.",
    tags: [
      DataTechnologies.Docker,
      DataTechnologies.Kubernetes,
      DataTechnologies.RabbitMQ,
      DataTechnologies.Redis,
    ],
  },
  {
    title: "Acompañamiento técnico en desarrollo",
    problem:
      "Un equipo puede necesitar criterio de arquitectura, revisión de código o alguien que ordene la entrega técnica.",
    deliverable:
      "Diseño de arquitectura, code review, mentoría y coordinación de sprints desde el rol de desarrollador de software.",
    tags: [
      DataTechnologies.Git,
      DataTechnologies.SonarQube,
      DataTechnologies.Docker,
      DataTechnologies.PHP,
      DataTechnologies.Javascript,
      DataTechnologies.TypeScript,
    ],
  },
  {
    title: "Bases de datos",
    problem:
      "Un modelo débil o consultas lentas terminan afectando la operación, los reportes y la integridad de la información.",
    deliverable:
      "Modelado, implementación y ajuste de bases PostgreSQL o MySQL para soportar el software en producción.",
    tags: [
      DataTechnologies.PostgreSQL, 
      DataTechnologies.MySQL, 
      DataTechnologies.MongoDB,
      DataTechnologies.Redis
    ],
  }
];

export default SERVICES;
