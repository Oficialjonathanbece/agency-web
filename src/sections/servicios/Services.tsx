import styles from "@/styles/servicios/Services.module.css";
import { SERVICES } from "../../constants/servicios/services";
import { generateWhatsAppLink } from "../../utils/whatsapp";

export default function Services() {
  return (
    <section className={styles.servicesSection}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Nuestros Servicios</h2>
        
        <div className={styles.grid}>
          {SERVICES.map((service) => (
            <div key={service.id} className={styles.card}>
              <span className={styles.tag}>{service.tag}</span>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardDescription}>{service.description}</p>
             
            {/* Contenedor de Acciones Dobles */}
            
              <div className={styles.actions}>
                {/* SI EXISTE URL, MUESTRA ESTE BOTÓN */}
                {service.url && (
                  <a 
                    href={service.url}
                    target="_blank" 
                    rel="noopener noreferrer"
                    className={styles.primaryButton}
                  >
                    Ver Proyecto
                  </a>
                )}

                {/* WHATSAPP SIEMPRE APARECE */}
                <a 
                  href={generateWhatsAppLink(service.whatsappMessage)}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={styles.secondaryButton}
                >
                  WhatsApp
              </a>
            </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}