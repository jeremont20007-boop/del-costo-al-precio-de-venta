/* ============ EMBUDO COMÚN DE LAS PÁGINAS DE VENTA (08/12/2026) ============
   Lo que hacen las landings de Pedro (Utmify + reproductor vturb), versión propia y gratis.
   Se carga en el <head> de cada página:  <script src="../embudo.js" data-pixel="ID"></script>
   1. Píxel de Meta lo antes posible (PageView aunque la persona se vaya en 2 segundos).
   2. Guarda los UTM del anuncio 30 días: si vuelve otro día sin UTM, la venta igual se atribuye.
   3. Al tocar un botón de pago (Impultienda, Hotmart, Mercado Pago) le agrega los UTM que falten.
   4. Mide el video: VideoPlay y VideoAvance 25/50/75/95 % (eventos personalizados del píxel).
   5. Mide cuánto baja la persona: Scroll50 y Scroll90.
   6. Botón que aparece con el video (formato VSL): <div data-aparece-video="ID-del-video" data-segundo="300" hidden>…</div>
   7. Aviso de Meta al pie (lo exige la política de anuncios).
   No inventa urgencia ni contadores de «personas viendo»: eso es publicidad engañosa (Ley 24.240). */
(function () {
  var s = document.currentScript, PIXEL = s && s.getAttribute('data-pixel');
  var CLAVES = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid', 'sck', 'src'];
  var LS = 'mya_utm', DIAS = 30;

  // 1. Píxel en el head
  if (PIXEL && !window.fbq) {
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', PIXEL); fbq('track', 'PageView');
  }
  function custom(ev, data) { try { if (window.fbq) fbq('trackCustom', ev, Object.assign({ pagina: location.pathname }, data || {})); } catch (e) {} }

  // 2. UTM: los de la URL mandan; si no hay, los guardados (30 días)
  var q = new URLSearchParams(location.search), utm = {};
  CLAVES.forEach(function (k) { if (q.get(k)) utm[k] = q.get(k); });
  try {
    if (Object.keys(utm).length) localStorage.setItem(LS, JSON.stringify({ t: Date.now(), p: utm }));
    else { var g = JSON.parse(localStorage.getItem(LS) || 'null'); if (g && Date.now() - g.t < DIAS * 864e5) utm = g.p; }
  } catch (e) {}
  window.MYA_UTM = utm;

  // 3. Botones de pago: completar los UTM que falten (no pisa los que la página ya puso)
  var PAGO = /impultienda\.ar|hotmart\.com|mpago\.li|mercadopago\.com/i;
  function conUtm(href) {
    try {
      var u = new URL(href, location.href);
      if (!PAGO.test(u.hostname)) return href;
      Object.keys(utm).forEach(function (k) { if (k !== 'fbclid' && !u.searchParams.get(k)) u.searchParams.set(k, utm[k]); });
      if (!u.searchParams.get('sck') && utm.utm_source) u.searchParams.set('sck', [utm.utm_source, utm.utm_campaign, utm.utm_content].filter(Boolean).join('|').slice(0, 200));
      return u.toString();
    } catch (e) { return href; }
  }
  document.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('a[href]');
    if (a && PAGO.test(a.href)) a.href = conUtm(a.href);
  }, true);
  window.MYA_conUtm = conUtm;

  document.addEventListener('DOMContentLoaded', function () {
    // 4 y 6. Video: avance y botón que aparece
    document.querySelectorAll('video').forEach(function (v, i) {
      var id = v.id || ('video' + (i + 1)), hechos = {};
      v.addEventListener('play', function () { if (!hechos.play) { hechos.play = 1; custom('VideoPlay', { video: id }); } });
      v.addEventListener('timeupdate', function () {
        if (!v.duration || v.loop && hechos[95]) return;
        var pct = v.currentTime / v.duration * 100;
        [25, 50, 75, 95].forEach(function (m) { if (pct >= m && !hechos[m]) { hechos[m] = 1; custom('VideoAvance', { video: id, avance: m }); } });
        document.querySelectorAll('[data-aparece-video="' + id + '"]').forEach(function (el) {
          if (el.hidden && v.currentTime >= Number(el.getAttribute('data-segundo') || 0)) { el.hidden = false; try { localStorage.setItem('mya_cta_' + id, '1'); } catch (e) {} custom('BotonVisible', { video: id }); }
        });
      });
      try { if (localStorage.getItem('mya_cta_' + id)) document.querySelectorAll('[data-aparece-video="' + id + '"]').forEach(function (el) { el.hidden = false; }); } catch (e) {}
    });

    // 7. Aviso de Meta al pie
    var pie = document.querySelector('footer');
    if (pie && !/afiliado ni respaldado/i.test(pie.textContent)) {
      var p = document.createElement('p');
      p.textContent = 'Este sitio no está afiliado ni respaldado por Meta, Facebook ni Instagram. Contenido educativo e informativo: no garantiza resultados.';
      p.style.cssText = 'font-size:11px;opacity:.7;margin:10px auto 0;max-width:860px;padding:0 18px 12px;text-align:center';
      pie.appendChild(p);
    }
  });

  // 5. Profundidad de lectura
  var hechosScroll = {};
  addEventListener('scroll', function () {
    var h = document.documentElement, pct = (h.scrollTop + innerHeight) / h.scrollHeight * 100;
    [50, 90].forEach(function (m) { if (pct >= m && !hechosScroll[m]) { hechosScroll[m] = 1; custom('Scroll' + m); } });
  }, { passive: true });
})();
