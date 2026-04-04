import { useRef, useState } from 'react';

export function useDraggableScroll() {
  const ref = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const onMouseDown = (e: React.MouseEvent) => {
    if (!ref.current) return;
    
    setIsDragging(true);
    // Registramos la posición inicial del mouse y del scroll
    setStartX(e.pageX - ref.current.offsetLeft);
    setScrollLeft(ref.current.scrollLeft);
    
    // Cambiamos el cursor visualmente
    ref.current.style.cursor = 'grabbing';
    ref.current.style.userSelect = 'none'; // Evita seleccionar texto
    ref.current.style.scrollSnapType = 'none'; // Desactivamos el imán para que no luche contra el mouse
  };

  const onMouseUp = () => {
    setIsDragging(false);
    if (ref.current) {
      ref.current.style.cursor = 'grab';
      ref.current.style.scrollSnapType = 'x mandatory'; // Reactivamos el imán
    }
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !ref.current) return;
    
    e.preventDefault();
    // Calculamos cuánto se ha movido el mouse desde el clic inicial
    const x = e.pageX - ref.current.offsetLeft;
    const walk = (x - startX) * 2; // Multiplicador de sensibilidad (puedes subirlo a 3 si quieres más velocidad)
    
    // Aplicamos el movimiento al scroll del contenedor
    ref.current.scrollLeft = scrollLeft - walk;
  };

  return { 
    ref, 
    onMouseDown, 
    onMouseLeave: onMouseUp, 
    onMouseUp, 
    onMouseMove, 
    isDragging 
  };
}