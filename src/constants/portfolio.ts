export interface PortfolioItem {
  id: string;
  title: string;
  type: "image" | "video";
  url: string; // Ruta al archivo en /public o enlace externo
  serviceId: string; // Para conectar con 'web', 'design' o 'cm'
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "4",
    title: "Branding Pollito",
    type: "video",
    url: "/proyectos/publicidad4.mp4",
    serviceId: "design"
  },
  {
    id: "5",
    title: "E-commerce Calzado",
    type: "video",
    url: "/proyectos/publicidad5.mp4",
    serviceId: "web"
  },
  {
    id: "6",
    title: "Estrategia TikTok",
    type: "video",
    url: "/proyectos/publicidad6.mp4",
    serviceId: "cm"
  },
];