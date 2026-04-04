import Hero from "../sections/hero";
import Services from "../sections/Services";
import Portfolio from "../sections/Portfolio";
import Footer from "../sections/Footer";
import TextTransition from "../components/TextTransition";
import { TRANSITIONS } from "../constants/transitions";
import InteractiveBanner from "../components/InteractiveBanner";
import ArtistShowcase from "../components/ArtistShowcase";
import { BANNERS } from "../constants/banener";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Aquí es donde vive el contenido después del Preloader */}

      {/* Próximamente: <Hero /> */}
      <Hero />
      <TextTransition data={TRANSITIONS.calidad} />

      {/* Bloque interactivo antes del cierre */}
      <InteractiveBanner data={BANNERS.experiencia} />
      <InteractiveBanner data={BANNERS.trabajemos} />
      <InteractiveBanner data={BANNERS.usuario} />

      <Portfolio />

   
    
  
      <ArtistShowcase />
      <Services />
     


      {/* Próximamente: <Footer /> */}
      <Footer />

    </div>
  );
}