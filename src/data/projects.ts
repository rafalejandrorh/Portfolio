import shotsFuneasistencia from "../assets/projects/shots_funeasistencia.png";
import shotsSirepol from "../assets/projects/shots_sirepol.png";
import shotsSivac from "../assets/projects/shots_sivac.png";
import DataTechnologies from "./technologies";
import type { Project } from "./types";

const PROJECTS: Project[] = [
  {
    title: "Server-Driven UI",
    company: "Proyecto personal",
    problem:
      "Cambiar pantallas móviles suele exigir un nuevo release. Hacía falta un contrato para que el backend describiera la UI y el cliente la renderizara.",
    role: "Diseño e implementación de las dos librerías y de la demo que las integra.",
    outcome:
      "Un backend PHP puede emitir pantallas y una app Flutter puede pintarlas. Cada librería se puede adoptar sola; la demo muestra el flujo completo con autenticación, pantallas y acciones.",
    parts: [
      {
        name: "SDUI-Core",
        summary:
          "Builders PHP que emiten JSON Stac. No depende de Laravel, Symfony ni del cliente Flutter.",
      },
      {
        name: "Flutter-SDUI",
        summary:
          "Cliente sdui_client que carga, cachea y pinta pantallas Stac. No genera el JSON; el host aporta autenticación y navegación.",
      },
      {
        name: "SDUI-Demo",
        summary:
          "Host Laravel y app Flutter. Integra las dos librerías para mostrar el flujo de punta a punta.",
      },
    ],
    repos: [
      { label: "SDUI-Core", href: "https://github.com/rafalejandrorh/SDUI-Core" },
      { label: "Flutter-SDUI", href: "https://github.com/rafalejandrorh/Flutter-SDUI" },
      { label: "SDUI-Demo", href: "https://github.com/rafalejandrorh/SDUI-Demo" },
    ],
    tags: [DataTechnologies.PHP, DataTechnologies.Laravel, DataTechnologies.Flutter],
  },
  {
    title: "API Toolkit Bundle",
    company: "Desarrollo propio",
    problem:
      "Cada API Symfony repetía autenticación, integridad de requests, auditoría y utilidades HTTP.",
    role: "Diseño e implementación del bundle reutilizable.",
    outcome:
      "Infraestructura opt-in para JWT/OAuth, HMAC, rate limit, auditoría, cifrado AES-256-GCM, cache y mensajería.",
    tags: [
      DataTechnologies.PHP,
      DataTechnologies.Symfony,
      DataTechnologies.Redis,
      DataTechnologies.RabbitMQ,
      DataTechnologies.MongoDB,
      DataTechnologies.PostgreSQL
    ],
  },
  {
    title: "CI/CD GitFlow",
    company: "Desarrollo propio",
    problem:
      "Las apps Symfony necesitaban un pipeline repetible desde integración hasta producción.",
    role: "Diseño de plantillas y ejemplos de GitFlow.",
    outcome:
      "Pipeline centralizado con GitLab CI, build de imagen, Helm y promoción por ambientes con Argo CD.",
    github: "https://github.com/rafalejandrorh/ci-templates-example",
    tags: [
      DataTechnologies.PHP,
      DataTechnologies.Symfony,
      DataTechnologies.GitLab,
      DataTechnologies.Docker,
      DataTechnologies.Kubernetes,
      DataTechnologies.SonarQube,
    ],
  },
  {
    title: "SIREPOL",
    company: "Policía del Municipio Cristóbal Rojas",
    problem:
      "La gestión de reseñas policiales dependía de procesos manuales y dificultaba la trazabilidad operativa.",
    role: "Desarrollo e implementación de la aplicación web, autenticación, reportes e integraciones.",
    outcome:
      "Sistema de Reseña Policial con 2FA, generación de PDF, geolocalización, roles, historial y API REST para consumo interno y externo.",
    image: shotsSirepol,
    imageAlt: "Pantalla de inicio de sesión de SIREPOL",
    tags: [
      DataTechnologies.Laravel,
      DataTechnologies.Bootstrap,
      DataTechnologies.JQuery,
      DataTechnologies.Redis,
      DataTechnologies.PostgreSQL,
      DataTechnologies.Grafana,
    ],
  },
  {
    title: "FuneAsistencia",
    company: "Seguros La Fe, C.A.",
    problem:
      "La aseguradora necesitaba una interfaz clara para emitir y gestionar pólizas de previsión funeraria.",
    role: "Desarrollo frontend de la aplicación web.",
    outcome:
      "Flujo de coberturas y emisión de pólizas disponible para el equipo operativo de la aseguradora.",
    image: shotsFuneasistencia,
    imageAlt: "Pantalla de coberturas de FuneAsistencia",
    tags: [
      DataTechnologies.Laravel,
      DataTechnologies.Bootstrap,
      DataTechnologies.JQuery,
      DataTechnologies.CSS,
      DataTechnologies.Javascript,
    ],
  },
  {
    title: "SIIGEAPI",
    company: "CICPC y Seguros La Fe, C.A.",
    problem:
      "Hacía falta un panel para administrar el acceso a APIs, tokens y trazas de consumo.",
    role: "Desarrollo e implementación del sistema de gestión de APIs.",
    outcome:
      "Gestión de tokens, endpoints, roles, historial de sesión y trazabilidad de operaciones sobre la API.",
    tags: [
      DataTechnologies.Laravel,
      DataTechnologies.Bootstrap,
      DataTechnologies.JQuery,
      DataTechnologies.PostgreSQL,
    ],
  },
  {
    title: "API de Autenticación",
    company: "Seguros La Fe, C.A.",
    problem:
      "Empresas y aliados externos necesitaban validar credenciales de forma controlada.",
    role: "Implementación de la API de autenticación.",
    outcome:
      "Servicio de autenticación para validar el acceso de aliados externos a los servicios expuestos.",
    tags: [DataTechnologies.Laravel, DataTechnologies.PostgreSQL],
  },
  {
    title: "API Gateway",
    company: "CICPC",
    problem:
      "Instituciones y empresas externas requerían un punto único y controlado para consultar servicios.",
    role: "Implementación de la API Gateway.",
    outcome:
      "Exposición de servicios de consulta a terceros mediante un gateway con control de acceso.",
    tags: [DataTechnologies.Laravel, DataTechnologies.PostgreSQL],
  },
  {
    title: "SIVACRIM",
    company: "CICPC",
    problem:
      "Las experticias criminalísticas necesitaban un registro digital y una forma de validar su autenticidad.",
    role: "Desarrollo backend del Sistema de Validación Criminalística.",
    outcome:
      "Almacenamiento de experticias y validación de autenticidad mediante código QR.",
    tags: [
      DataTechnologies.PHP,
      DataTechnologies.Laravel,
      DataTechnologies.JQuery,
      DataTechnologies.PostgreSQL,
    ],
  },
  {
    title: "SIVAC",
    company: "CICPC",
    problem:
      "La institución necesitaba validar credenciales de forma rápida y verificable.",
    role: "Desarrollo del Sistema Validador de Credenciales.",
    outcome: "Validación de credenciales mediante código QR.",
    image: shotsSivac,
    imageAlt: "Pantalla de verificación de seguridad de SIVAC",
    tags: [
      DataTechnologies.Symfony,
      DataTechnologies.Express,
      DataTechnologies.Angular,
      DataTechnologies.MySQL,
    ],
  },
  {
    title: "SIRDES",
    company: "CICPC",
    problem:
      "Tras el doble terremoto del 24 de junio se requería registrar personas desaparecidas con un sistema dedicado.",
    role: "Desarrollo del Sistema de Registro de Personas Desaparecidas.",
    outcome:
      "Sistema institucional para el registro y seguimiento de personas desaparecidas.",
    tags: [DataTechnologies.PHP, DataTechnologies.Laravel, DataTechnologies.PostgreSQL],
  },
  {
    title: "SIICOC",
    company: "CICPC",
    problem:
      "La investigación contra organizaciones criminales requería un sistema integrado de apoyo operativo.",
    role: "Desarrollo backend del Sistema Integrado de Investigación Contra Organizaciones Criminales.",
    outcome: "Sistema institucional en operación, con soporte posterior en producción.",
    tags: [DataTechnologies.PHP, DataTechnologies.Laravel, DataTechnologies.PostgreSQL],
  },
];

export default PROJECTS;
