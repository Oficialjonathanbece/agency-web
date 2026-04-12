import { SERVICES } from "../servicios/services";

export interface PortfolioItem {
  id: string;
  title: string;
  type: "image" | "video";
  url: string; // Ruta al archivo en /public o enlace externo
  serviceId: string; // Para conectar con 'web', 'design' o 'cm'
  whatsappMessage?: string;
}

const items: Omit<PortfolioItem, 'whatsappMessage'>[] = [
  {
    id: "design",
    title: "Diseño grafico",
    type: "video",
    url: "/proyectos/publicidad4.mp4",
    serviceId: "design",
  },
  {
    id: "web",
    title: "Tienda Virtual",
    type: "video",
    url: "/proyectos/publicidad5.mp4",
    serviceId: "web",
  },
  {
    id: "cm",
    title: "Estrategias",
    type: "video",
    url: "/proyectos/publicidad6.mp4",
    serviceId: "cm",
  },

  {
    id: "sc",
    title: "Servicio Al Cliente",
    type: "video",
    url: "/proyectos/publicidad4.mp4",
    serviceId: "sc",
  },

  {
    id: "sp",
    title: "Soporte Tecnico",
    type: "video",
    url: "/proyectos/publicidad5.mp4",
    serviceId: "sp",
  },
  
];

export const PORTFOLIO_ITEMS = items.map(item => {
  // Buscamos el servicio que corresponde a este proyecto
  const service = SERVICES.find(s => s.id === item.serviceId);
  
  return {
    ...item,
    // Si encuentra el servicio, usa su mensaje. Si no, usa uno genérico.
    whatsappMessage: service 
      ? service.whatsappMessage 
      : "Hola quiero informacion del Proyecto Oforce"
  };
});