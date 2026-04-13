export interface Service {
  id: string;
  title: string;
  description: string;
  tag: string;
  url?: string; // Para servicios que tengan una URL específica (como la tienda virtual)
  whatsappMessage: string; // Ya lo dejamos preparado para el futuro
}

export const SERVICES: Service[] = [
  {
    id: "web",
    title: "Desarrollo Web",
    description: "Creación de páginas modernas, rápidas y optimizadas para SEO utilizando las últimas tecnologías.",
    tag: "Next.js / React",
    whatsappMessage: "Hola! Vengo de la web y me interesa el servicio de Desarrollo Web."
  },
  {
    id: "design",
    title: "Diseño Publicitario",
    description: "Flyers, banners y piezas gráficas de alto impacto que captan la atención de tus clientes.",
    tag: "Photoshop / Illustrator",
    whatsappMessage: "Hola! Me gustaría cotizar el diseño de unos flyers publicitarios."
  },
  {
    id: "cm",
    title: "Community Manager",
    description: "Gestión estratégica de redes sociales para aumentar tu comunidad y fidelizar a tu audiencia.",
    tag: "Estrategia / Contenido",
    whatsappMessage: "Hola! Quisiera información sobre los planes de Community Manager."
  },
  {
    id: "vt",
    title: "Tienda de productos",
    description: "Lleve un obsequio con la primera compra.",
    tag: "Tienda Virtual",
    whatsappMessage: "Hola Sebastian quiero comprar productos del Proyecto Oforce",
    url: "http://localhost:3001"
  },
  {
    id: "sc",
    title: "Servicio al Cliente",
    description: "Comuniquese en cualquier momento con nosotros.",
    tag: "Servicio  24/7",
    whatsappMessage: "Hola Sebastian quiero informacion del Proyecto Oforce"
  },
  {
    id: "sp",
    title: "Soporte Tecnico",
    description: "Reporte sus incosistencias y nuestro equipo lo atendera rapidamente.",
    tag: "Soporte  24/7",
    whatsappMessage: "Hola Sebastian quiero soporte tecnico del Proyecto Oforce"
  },
];