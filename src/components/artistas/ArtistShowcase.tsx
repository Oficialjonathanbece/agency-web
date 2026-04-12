// ArtistShowcase.tsx
"use client";
import { useState, useEffect } from "react";
import styles from "@/styles/artistas/ArtistShowcase.module.css";
import { ARTISTS_DATA } from "../../constants/artistas/artists";

export default function ArtistShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  
  // Mantener el estado isHovered es útil para aplicar el estilo y pausar el autoplay
  const [isHovered, setIsHovered] = useState(false);

  // Autoplay
  useEffect(() => {
    if (isHovered) return; // Sigue siendo útil pausar si el mouse está encima

    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => 
        prevIndex === ARTISTS_DATA.length - 1 ? 0 : prevIndex + 1
      );
    }, 2000); // 2 segundos

    return () => clearInterval(interval);
  }, [isHovered]);

  return (
    <section className={styles.section}>
      <div 
        className={styles.mainContainer}>
        {/* --- CÍRCULO FIJO (Contenedor de Imágenes con ZOOM) --- */}
        {/* Aquí aplicamos la clase de hover para el zoom */}
        <div className={`${styles.circleContainer} ${isHovered ? styles.zoomActive : ""}`}>
          {ARTISTS_DATA.map((artist, index) => (
            <div 
              key={artist.id}
              className={`${styles.imageSlide} ${activeIndex === index ? styles.activeSlide : ""}`}
              style={{ backgroundImage: `url(${artist.imageUrl})` }}
            >
              {/* Capa negra opaca individual para cada imagen */}
              <div className={styles.overlay} />
            </div>
          ))}
        </div>


        {/* Navegación Simple (La mantenemos, es útil para el UX) */}
        <div className={styles.nav}>
          {ARTISTS_DATA.map((_, index) => (
            <button 
              key={index}
              className={`${styles.dot} ${activeIndex === index ? styles.activeDot : ""}`}
              onClick={() => setActiveIndex(index)}
              aria-label={`Ver slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}