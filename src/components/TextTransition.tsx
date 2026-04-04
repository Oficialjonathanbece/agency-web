"use client";
import { useEffect, useRef, useState } from "react";
import styles from "../styles/TextTransition.module.css";
import { TransitionText } from "../constants/transitions";

interface Props {
  data: TransitionText;
}

export default function TextTransition({ data }: Props) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
          setIsVisible(entry.isIntersecting);
      },
      { 
        threshold: data.threshold || 0.2, // Usamos el threshold de la constante o 0.2 por defecto
        rootMargin: "0px 0px -50px 0px" // Margen para que no se corte justo al borde
      }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div 
      ref={sectionRef} 
      className={`${styles.container} ${styles[data.variant]}`}
    >
      <div className={styles.wrapper}>
        <p className={`${styles.text} ${isVisible ? styles.active : ""}`}>
          {data.body}
          {data.highlight && (
            <span className={styles.highlight}> {data.highlight}</span>
          )}
        </p>
      </div>
    </div>
  );
}