import type { ProcessStep } from "./types";

const PROCESS: ProcessStep[] = [
  {
    step: "01",
    title: "Descubrimiento",
    description:
      "Revisión del problema, sistemas actuales y las restricciones técnicas para definir un alcance realista.",
  },
  {
    step: "02",
    title: "Diseño",
    description:
      "Proponer la arquitectura, el modelo de datos y los contratos de integración antes de escribir la mayor parte del código.",
  },
  {
    step: "03",
    title: "Implementación",
    description:
      "Desarrollo de forma iterativa, con revisión de código, pruebas y foco en mantenibilidad.",
  },
  {
    step: "04",
    title: "Despliegue",
    description:
      "Preparación de ambientes, contenedores y pasos para salida a producción con el menor impacto posible.",
  },
  {
    step: "05",
    title: "Acompañamiento",
    description:
      "Ajustes, documentación y preparación para que el equipo pueda operar y evolucionar.",
  },
];

export default PROCESS;
