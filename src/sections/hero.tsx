"use client";
import { useState, useEffect, useRef } from "react";
import styles from "../styles/hero.module.css";
import { HERO_CONTENT } from "../constants/hero";

export default function Hero() {
  const [stage, setStage] = useState<"initial" | "moving" | "final">("initial");
  const [videoLoaded, setVideoLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // 1. BLOQUEO DE SCROLL AL CARGAR
    document.body.style.overflow = "hidden";

    // 2. TIMELINE DE ANIMACIÓN
    const timer = setTimeout(() => {
      setStage("moving"); // El texto empieza a subir
    }, HERO_CONTENT.animationDelay);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "unset"; // Limpieza al desmontar
    };
  }, []);

  // 3. DETECTOR DE CARGA DE VIDEO
  const handleVideoLoad = () => {
    setVideoLoaded(true);
    // Liberamos el scroll un poco después de que el video entra
    setTimeout(() => {
      setStage("final");
      document.body.style.overflow = "unset";
    }, HERO_CONTENT.videoFadeInDuration);
  };

  return (
    <section className={styles.heroContainer}>
      {/* CAPA DE TEXTO */}
      <div className={`${styles.textWrapper} ${styles[stage]}`}>
        <h1 className={styles.title}>{HERO_CONTENT.title}</h1>
        <p className={styles.slogan}>{HERO_CONTENT.slogan}</p>
      </div>

      {/* CONTENEDOR DEL VIDEO 1080p */}
      <div className={`${styles.videoContainer} ${videoLoaded ? styles.fadeIn : ""}`}>
        <video
          ref={videoRef}
          src={HERO_CONTENT.videoUrl}
          muted
          autoPlay
          poster={HERO_CONTENT.posterUrl}
          loop
          playsInline
          onCanPlayThrough={handleVideoLoad}
          className={styles.videoElement}>  
          <source src={HERO_CONTENT.videoUrl} type="video/mp4" />
        Tu navegador no soporta videos.
        </video>
        {/* Overlay para asegurar legibilidad del texto */}
        <div className={styles.videoOverlay} />
      </div>
    </section>
  );
}