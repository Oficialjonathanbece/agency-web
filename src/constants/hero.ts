export interface HeroData {
  title: string;
  slogan: string;
  videoUrl: string;
  posterUrl: string;
  animationDelay: number; // Tiempo en milisegundos antes de que el texto suba
  videoFadeInDuration: number; // Duración del fade in del video
}

export const HERO_CONTENT: HeroData = {
  title: "OFORCE",
  slogan: "ELEVAMOS TU PROYECTO",
  // Asegúrate de tener el video en public/videos/hero-bg.mp4
  videoUrl: "/videos/videobanner2.mp4", 
  posterUrl: "/baner/off-line.png",
  animationDelay: 1500, // 2.5 segundos de impacto inicial antes de subir
  videoFadeInDuration: 1000, // 1.5 segundos de fundido para el video
};