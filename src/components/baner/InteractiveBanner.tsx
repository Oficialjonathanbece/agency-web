"use client";
import styles from "@/styles/baner/InteractiveBanner.module.css";
import { BannerData } from "../../constants/baner/banener";

interface Props {
  data: BannerData;
}

export default function InteractiveBanner({ data }: Props) {
  const loopItems = Array(10).fill(data.description);

  // Función para renderizar el texto con el highlight
  const renderTextWithHighlight = (text: string) => {
    if (!data.highlight) return text;

    const parts = text.split(new RegExp(`(${data.highlight})`, "gi"));
    return parts.map((part, index) => 
      part.toLowerCase() === data.highlight?.toLowerCase() ? (
        <span key={index} className={styles.highlightText}>
          {part}
        </span>
      ) : (
        part
      )
    );
  };

  return (
    <section className={styles.section}>
      <a href={data.link} className={styles.link}>
        
        {/* Parte Superior: Efecto de Palabra */}
        <div className={styles.mainWordContainer}>
          <span className={`${styles.ghostWord} styles.left`}>
            {data.mainWord}
          </span>

        <h2 className={styles.word}style={{ color: data.color }}
        >{data.mainWord}
        </h2>
          
          <span className={`${styles.ghostWord} ${styles.right}`}>
            {data.mainWord}
          </span>
        </div>

        {/* Parte Inferior: Banner Loop */}
        <div className={styles.marqueeContainer}style={{ backgroundColor: data.color }}>
          <div className={styles.marqueeContent}>
            {loopItems.map((text, i) => (
              <span key={i} className={styles.marqueeText}>
                {renderTextWithHighlight(text)} •
              </span>
            ))}
          </div>
        </div>

      </a>
    </section>
  );
}