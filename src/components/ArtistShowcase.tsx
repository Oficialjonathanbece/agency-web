"use client";
import { useState,useEffect } from "react";
import styles from "../styles/ArtistShowcase.module.css";
import { ARTISTS_DATA } from "../constants/artists";

export default function ArtistShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  
  useEffect(() => {
    if (isHovered) return; // Pausa el autoplay si el mouse está encima

    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => 
        prevIndex === ARTISTS_DATA.length - 1 ? 0 : prevIndex + 1
      );
    }, 2000); // 5 segundos

    return () => clearInterval(interval);
  }, [isHovered]);

  const currentArtist = ARTISTS_DATA[activeIndex];
  
  return (
    <section className={styles.section}>
      <div 
        className={styles.mainContainer}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* --- CÍRCULO FIJO (Contenedor de Imágenes) --- */}
        <div className={styles.circleContainer}>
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

        {/* Contenido de Texto */}
        <div className={styles.textWrapper}>
          <h2 className={`${styles.name} ${isHovered ? styles.hollow : ""}`}>
            {currentArtist.name}
          </h2>
          <p className={styles.subtitle}>{currentArtist.subtitle}</p>
        </div>

        {/* Navegación Simple (Opcional: puedes cambiarla por Scroll automático) */}
        <div className={styles.nav}>
          {ARTISTS_DATA.map((_, index) => (
            <button 
              key={index}
              className={`${styles.dot} ${activeIndex === index ? styles.activeDot : ""}`}
              onClick={() => setActiveIndex(index)}
              aria-label={`Ver artista ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}