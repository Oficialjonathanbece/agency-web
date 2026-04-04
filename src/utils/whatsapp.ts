/**
 * Genera un enlace de WhatsApp con un mensaje predefinido.
 * @param message El texto que aparecerá en el chat del cliente.
 * @returns Un string con la URL formateada.
 */
export const generateWhatsAppLink = (message: string): string => {
  const PHONE_NUMBER = "573135667268"; // <-- COLOCA AQUÍ TU NÚMERO (con código de país, sin el +)
  
  // encodeURIComponent convierte espacios y caracteres especiales para que la URL sea válida
  const encodedMessage = encodeURIComponent(message);
  
  return `https://wa.me/${PHONE_NUMBER}?text=${encodedMessage}`;
};