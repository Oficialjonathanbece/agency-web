export interface BannerData {
  id: string;
  mainWord: string;
  description: string;
  highlight?: string; // Palabra que queremos resaltar en amarillo
  link: string;
  color?: string; // Por si quieres que un banner sea amarillo y otro blanco
}

export const BANNERS: Record<string, BannerData> = {
  trabajemos: {
    id: "cta-work",
    mainWord: "Auditoría Gratuita",
    description: "Diseño Gráfico • Edición de Video • Desarrollo Web • Creatividad",
    link: "/contacto",
    color: "#facc15" 
  },
  usuario: {
    id: "cta-ux",
    mainWord: "Recursos Premium",
    description: "Plantillas de Contenido • HTML • CSS • PSD",
    link: "#services",
    color: "#ffffff"
  },
    experiencia: {
    id: "cta-exp",
    mainWord: "NUESTRA HISTORIA",
    description: "Únete a la comunidad y transforma tu marca • Regístrate y deja tu huella • Crea tu cuenta y empieza a interactuar",
    highlight: "Regístrate y deja tu huella",
    link: "/historia",
    color: "#ffffff"
  },
};