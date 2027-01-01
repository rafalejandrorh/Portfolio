import type { ProcessStep } from "./types";

const PROCESS: ProcessStep[] = [
  {
    step: "01",
    title: "Descubrimiento",
    description:
      "Reviso el problema, los sistemas actuales y las restricciones técnicas para definir un alcance realista.",
  },
  {
    step: "02",
    title: "Diseño",
    description:
      "Propongo la arquitectura, el modelo de datos y los contratos de integración antes de escribir la mayor parte del código.",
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
      "Preparo ambientes, contenedores y pasos de salida a producción con el menor impacto posible.",
  },
  {
    step: "05",
    title: "Acompañamiento",
    description:
      "Ajusto, documento y dejo el software listo para que el equipo pueda operarlo y evolucionarlo.",
  },
];

export default PROCESS;
