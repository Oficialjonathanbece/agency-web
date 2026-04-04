export interface Artist {
  id: number;
  name: string;
  subtitle: string;
  imageUrl: string;
}

export const ARTISTS_DATA: Artist[] = [
  { 
    id: 1, 
    name: "ARTISTA ALPHA", 
    subtitle: "Producción Audiovisual • 2024",
    imageUrl: "/marcas/Mesadetrabajo1.png" 
  },
  { 
    id: 2, 
    name: "MARCA BETA", 
    subtitle: "E-commerce & Branding",
    imageUrl: "/marcas/Mesadetrabajo2.png" 
  },
  { 
    id: 3, 
    name: "PROYECTO GAMMA", 
    subtitle: "Motion Graphics Editor",
    imageUrl: "/marcas/Mesadetrabajo3.png" 
  },
    { 
    id: 4, 
    name: "PROYECTO GAMMA", 
    subtitle: "Motion Graphics Editor",
    imageUrl: "/marcas/Mesadetrabajo4.png" 
  }
];