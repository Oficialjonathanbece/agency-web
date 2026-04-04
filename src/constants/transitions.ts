export interface TransitionText {
  id: string;
  body: string;
  highlight?: string; // Palabra que queremos resaltar en amarillo
  variant: "reveal" | "parallax";
  threshold?: number; // El tipo de movimiento que definimos
}

export const TRANSITIONS: Record<string, TransitionText> = {
  enfoque: {
    id: "enfoque",
    body: "No solo construimos interfaces, diseñamos soluciones digitales que ",
    highlight: "conectan con personas.",
    variant: "parallax", // Movimiento de aparición elegante
    threshold: 1
  },
  calidad: {
    id: "calidad",
    body: "La excelencia no es un acto, es un hábito. Elevamos cada detalle para garantizar un impacto ",
    highlight: "excepcional.",
    variant: "reveal", // Movimiento fluido de desplazamiento horizontal
    threshold: 0.9
  }
};