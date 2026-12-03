/* ============ CONFIGURACIÓN DE «ENTRENÁ EN LOS BACHES» ============
   Cambiar acá precio, checkout, contacto o píxel; después commit + push. */
window.CONFIG = {
  precioPesos: "14.990",          // libro, exento
  precioVideoteca: "7.990",       // complemento gravado, se vende aparte
  videotecaUrl: "https://pay.hotmart.com/L108760258D",  // Hotmart, producto 9129317 (el bump del checkout no se muestra); vacío = sin botón
  precioApp: "4.990",              // app, suscripción mensual gravada, producto aparte (7 días gratis)
  appUrl: "https://pay.hotmart.com/N108781723P", // Hotmart, suscripción de la app; vacío = no se muestra el bloque
  diasGarantia: "7",
  checkoutUrl: "https://pay.hotmart.com/X108758948G",   // Hotmart, producto 9128463; vacío = el botón pide el libro por WhatsApp
  hotmartUrl: "https://pay.hotmart.com/X108758948G",
  leadWhatsApp: "5492995285513",
  contactoEmail: "",
  metaPixelId: ""                 // píxel propio de Rutina de los baches (no usar el de los libros del estudio)
};
