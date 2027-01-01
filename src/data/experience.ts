import logoCicpc from "../assets/companies/logo_cicpc.png";
import logoLafe from "../assets/companies/logo_lafe.png";
import logoSdc from "../assets/companies/logo_sdc.png";
import DataTechnologies from "./technologies";
import type { Experience } from "./types";

const EXPERIENCE: Experience[] = [
  {
    date: "Marzo 2025 - Actualidad",
    title: "Coordinador de desarrollo de software",
    company: "Cuerpo de Investigaciones Científicas, Penales y Criminalísticas (CICPC)",
    imageCompany: logoCicpc,
    summary:
      "Coordino el desarrollo de sistemas institucionales y sigo aportando como desarrollador de software en diseño, seguridad y entrega.",
    highlights: [
      "Diseño y estructuración de software con Laravel y Symfony bajo principios SOLID.",
      "Aplicación de OWASP Top 10, cifrado de datos sensibles y controles de acceso como 2FA.",
      "Liderazgo de Scrum: planificación, daily, retrospectivas y backlog.",
      "Code review, mentoría y coordinación con QA, bases de datos, infraestructura y redes.",
      "Desarrollo de SIRDES, SIVAC y la API SIIPOL.",
    ],
    link: "https://www.cicpc.gob.ve/",
    tags: [
      DataTechnologies.PHP,
      DataTechnologies.Laravel,
      DataTechnologies.Symfony,
      DataTechnologies.PostgreSQL,
      DataTechnologies.Git,
      DataTechnologies.Docker,
    ],
  },
  {
    date: "Julio 2026 - Actualidad",
    title: "Backend Tech Lead",
    company: "Empresa confidencial",
    summary:
      "Lidero la migración de un monolito hacia una arquitectura de microservicios orientada a eventos.",
    highlights: [
      "Desacoplamiento del monolito en 11 microservicios y una librería compartida de utilidades.",
      "RabbitMQ para publicación y suscripción de eventos entre servicios.",
      "Redis para bloqueos distribuidos, sesiones y caché.",
      "Despliegue de microservicios con Kubernetes.",
      "Code review, pair programming, SOLID y quality gates con SonarQube.",
    ],
    tags: [
      DataTechnologies.NodeJs,
      DataTechnologies.NestJS,
      DataTechnologies.RabbitMQ,
      DataTechnologies.Redis,
      DataTechnologies.Kubernetes,
      DataTechnologies.Docker,
      DataTechnologies.SonarQube,
    ],
  },
  {
    date: "Junio 2025 - Junio 2026",
    title: "Backend Developer",
    company: "Empresa confidencial",
    summary:
      "Desarrollé servicios backend para operaciones transaccionales, conciliación e integraciones de cumplimiento.",
    highlights: [
      "Módulo de disputas para órdenes P2P, tarifas y comisiones.",
      "Reconciliación de operaciones e integración con servicios de cuentas, riesgo y verificación.",
      "Mantenimiento de microservicios en Node.js.",
      "Pruebas de estrés y concurrencia con JMeter.",
    ],
    tags: [
      DataTechnologies.NodeJs,
      DataTechnologies.TypeScript,
      DataTechnologies.NestJS,
      DataTechnologies.PostgreSQL,
      DataTechnologies.Redis,
    ],
  },
  {
    date: "Julio 2024 - Marzo 2025",
    title: "Backend Developer",
    company: "Cuerpo de Investigaciones Científicas, Penales y Criminalísticas (CICPC)",
    imageCompany: logoCicpc,
    summary:
      "Desarrollé el Sistema de Validación Criminalística (SIVACRIM) para almacenar experticias y validar su autenticidad.",
    highlights: [
      "Backend para registro y consulta de experticias.",
      "Validación de autenticidad mediante código QR.",
    ],
    link: "https://www.cicpc.gob.ve/",
    tags: [
      DataTechnologies.PHP,
      DataTechnologies.Laravel,
      DataTechnologies.PostgreSQL,
      DataTechnologies.Git,
    ],
  },
  {
    date: "Julio 2022 - Enero 2025",
    title: "Full Stack Developer",
    company: "Simple Data Corp",
    imageCompany: logoSdc,
    summary:
      "Desarrollé funcionalidades, servicios e integraciones para aplicaciones del sector telecomunicaciones.",
    highlights: [
      "Nuevas funcionalidades en aplicaciones web con CodeIgniter.",
      "Servicios en PHP: web services SOAP y APIs REST.",
      "Integración de servicios externos y de terceros.",
      "Despliegue a producción, documentación técnica y análisis de requerimientos.",
    ],
    link: "https://www.simpledatacorp.com/",
    tags: [
      DataTechnologies.PHP,
      DataTechnologies.CodeIgniter,
      DataTechnologies.MySQL,
      DataTechnologies.JQuery,
      DataTechnologies.Bootstrap,
      DataTechnologies.GitLab,
      DataTechnologies.Docker,
      DataTechnologies.Grafana,
    ],
  },
  {
    date: "Enero 2024 - Abril 2024",
    title: "Frontend Web Developer",
    company: "Seguros La Fe, C.A.",
    imageCompany: logoLafe,
    summary:
      "Desarrollé la interfaz de FuneAsistencia y participé en la exposición segura de servicios para aliados externos.",
    highlights: [
      "Interfaz para emisión y gestión de pólizas de previsión funeraria.",
      "API de autenticación para empresas y aliados externos.",
      "Aplicación web para monitoreo y gestión de esa API.",
    ],
    tags: [
      DataTechnologies.Laravel,
      DataTechnologies.Bootstrap,
      DataTechnologies.JQuery,
      DataTechnologies.Javascript,
      DataTechnologies.CSS,
      DataTechnologies.PostgreSQL,
    ],
  },
  {
    date: "Febrero 2022 - Marzo 2023",
    title: "Backend Developer y monitoreo de aplicaciones",
    company: "Cuerpo de Investigaciones Científicas, Penales y Criminalísticas (CICPC)",
    imageCompany: logoCicpc,
    summary:
      "Construí servicios y sistemas internos, y luego di soporte a ambientes de desarrollo, QA y producción.",
    highlights: [
      "API Gateway para exponer servicios de consulta a instituciones externas.",
      "Backend de SIICOC y RENOAS.",
      "Repositorio Git institucional y mantenimiento de web services SOAP.",
      "Administración de servidores y monitoreo de SIIPOL, SIAES y SIICOC.",
    ],
    link: "https://www.cicpc.gob.ve/",
    tags: [
      DataTechnologies.PHP,
      DataTechnologies.Laravel,
      DataTechnologies.NodeJs,
      DataTechnologies.PostgreSQL,
      DataTechnologies.Git,
      DataTechnologies.Docker,
    ],
  },
];

export default EXPERIENCE;
