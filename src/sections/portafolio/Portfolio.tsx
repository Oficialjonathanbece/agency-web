"use client";
import styles from "@/styles/portafolio/Portfolio.module.css";
import { PORTFOLIO_ITEMS } from "../../constants/portafolio/portfolio";
import { useDraggableScroll } from "../../hooks/useDraggableScroll";
import { generateWhatsAppLink } from "@/utils/whatsapp";

export default function Portfolio() {
    const { ref, onMouseDown, onMouseUp, onMouseMove, onMouseLeave, isDragging } = useDraggableScroll();
  return (
    <section className={styles.portfolioSection} id="portfolio">
      <div className={styles.headerArea}>
        <h2 className={styles.sectionTitle}>
          Proyectos <br /> 
          <span style={{ color: '#facc15' }}>Seleccionados</span>
        </h2>
      </div>

      <div 
        ref={ref}
        className={`${styles.sliderContainer} ${isDragging ? styles.dragging : ""}`}
        onMouseDown={onMouseDown}
        onMouseLeave={onMouseLeave}
        onMouseUp={onMouseUp}
        onMouseMove={onMouseMove}
      >
        {PORTFOLIO_ITEMS.map((item) => (
          <div key={item.id} className={styles.portfolioItem}>
            
            <div className={styles.mediaWrapper}>
              {item.type === "video" ? (
                <video 
                  src={item.url} 
                  autoPlay 
                  muted 
                  loop 
                  playsInline
                  className={styles.media} 
                />
              ) : (
                <img 
                  src={item.url} 
                  alt={item.title} 
                  className={styles.media} 
                />
              )}
            </div>

            <div className={styles.infoWrapper}>
              <span className={styles.serviceTag}>{item.serviceId}</span>

              <a
              href={generateWhatsAppLink(item.whatsappMessage)}
              target="_blank" 
              rel="noopener noreferrer" 
              className={styles.portfolioLink}>
                <h3 className={styles.portfolioTitle}>
                  {item.title}
                </h3>
              </a>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}