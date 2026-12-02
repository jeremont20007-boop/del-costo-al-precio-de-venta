/* ============ CONFIGURACIÓN DE «RECETARIO DE LOS BACHES» ============
   Cambiar acá precio, checkout, contacto o píxel; después commit + push.
   Versión B de la página (combo de los dos libros): misma URL con ?v=combo */
window.CONFIG = {
  precioPesos: "9.990",           // precio de lanzamiento, libro exento
  precioLista: "12.990",          // precio después del lanzamiento (tiene que cobrarse de verdad)
  precioCombo: "19.990",          // recetario + Entrená en los baches (libro + libro, exento)
  precioPlanilla: "",             // bump «Planilla del domingo» ($ 4.990): vacío = no se muestra hasta que exista
  diasGarantia: "7",
  checkoutUrl: "",                // vacío = el botón pide el libro por WhatsApp; URL de Impultienda cuando exista el producto
  checkoutComboUrl: "",           // ídem para el combo
  leadWhatsApp: "5492995285513",
  contactoEmail: "",
  metaPixelId: "1848395193071729" // píxel propio «Rutina de los baches» (creado 02/12/2026, cuenta publicitaria 224191047)
};
