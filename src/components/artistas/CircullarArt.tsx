"use client";
import { useState, useEffect, useMemo } from "react";
import styles from "@/styles/artistas/CircullarArt.module.css";
import { ARTISTS_DATA } from "@/constants/artistas/artists";
import { useDraggableScroll } from "@/hooks/useDraggableScroll";

export default function ArtistShowcase() {
  // Traemos la lógica de arrastre que ya tenemos configurada
  const { ref, isDragging } = useDraggableScroll();
  
  const [rotation, setRotation] = useState(0);
  const [isHovered, setIsHovered] = useState(true);

  // Calculamos el ángulo entre cada artista
  const theta = 360 / ARTISTS_DATA.length;
  // El radio (Z) determina qué tan abierto es el círculo
  const radius = 300; 

  // Autoplay: Rotación constante si no hay interacción
  useEffect(() => {
    if (isDragging || isHovered) return;

    const interval = setInterval(() => {
      setRotation((prev) => prev - 0.2); // Velocidad de giro automático
    }, 16);

    return () => clearInterval(interval);
  }, [isDragging, isHovered]);

  return (
    <section className={styles.section}>
      <div 
        className={styles.perspectiveContainer}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div 
          ref={ref}
          className={`${styles.carousel} ${isHovered ? styles.zoomed : ""}`}
          style={{ 
            transform: `rotateY(${rotation}deg)`,
            // Pasamos la rotación actual para que el CSS pueda animar suave
            transition: isDragging ? "none" : "transform 0.5s ease-out"
          } as React.CSSProperties}
        >
          {ARTISTS_DATA.map((artist, index) => {
            // Posicionamos cada item en su ángulo correspondiente
            const itemAngle = theta * index;
            
            return (
              <div 
                key={artist.id}
                className={styles.artistCard}
                style={{ 
                  transform: `rotateY(${itemAngle}deg) translateZ(${radius}px)` 
                } as React.CSSProperties}
              >
                <div 
                  className={styles.imageBox}
                  style={{ backgroundImage: `url(${artist.imageUrl})` }}
                >
                  <div className={styles.overlay}>
                    <span className={styles.role}>{artist.subtitle}</span>
                    <h3 className={styles.name}>{artist.name}</h3>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}