export interface BannerData {
  id: string;
  mainWord: string;
  description: string;
  link: string;
  color?: string; // Por si quieres que un banner sea amarillo y otro blanco
}

export const BANNERS: Record<string, BannerData> = {
  trabajemos: {
    id: "cta-work",
    mainWord: "Creemos algo",
    description: "Diseño Gráfico • Edición de Video • Desarrollo Web • Creatividad",
    link: "/contacto",
    color: "#facc15" 
  },
  usuario: {
    id: "cta-ux",
    mainWord: "UX",
    description: "Branding • Motion Graphics • UI/UX • Fotografía Profesional",
    link: "#services",
    color: "#ffffff"
  },
    experiencia: {
    id: "cta-exp",
    mainWord: "EXP",
    description: "Branding • Motion Graphics • UI/UX • Fotografía Profesional",
    link: "#services",
    color: "#ffffff"
  }
};