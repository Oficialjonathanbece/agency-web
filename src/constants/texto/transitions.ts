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
    body: "No solo diseñamos, creamos máquinas de ventas digitales.",
    highlight: "digitales.",
    variant: "reveal", // Movimiento fluido de desplazamiento horizontal
    threshold: 0.9
  },

  ventas: {
    id: "ventas",
    body: "No solo construimos plataformas, diseñamos el futuro digital de tu negocio.",
    highlight: "negocio.",
    variant: "parallax", // Movimiento fluido de desplazamiento horizontal
    threshold: 0.9
  },

  Interacción: {
    id: "Interacción",
    body: "Tu marca no solo necesita ser vista, necesita generar conversación. Hagámoslo real.",
    highlight: "Hagámoslo real.",
    variant: "reveal", // Movimiento fluido de desplazamiento horizontal
    threshold: 0.9
  },  
  

    Resultados: {
    id: "Resultados",
    body: "Donde la estética impecable se encuentra con la funcionalidad de alto nivel.",
    highlight: "alto nivel.",
    variant: "parallax", // Movimiento fluido de desplazamiento horizontal
    threshold: 0.9
  }, 
};