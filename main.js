/* ════════════════════════════════════════════════════════════════
   KRYPTA TATTOO · NÚCLEO JAVASCRIPT
   Subbloques:
     17.1 · Flag JS activo
     17.2 · Diccionario i18n ES/EN
     17.3 · applyLang()
     17.4 · Año dinámico del footer
     17.5 · Header sticky
     17.6 · Reveal on scroll
     17.7 · Lightbox
     17.8 · Formulario de reserva
     17.9 · Selector de idioma
     17.10· Efecto "lit" de la navegación
     17.11· Showcase + Visor fullscreen de estilos
   ════════════════════════════════════════════════════════════════ */

/* 17.1 · Marca JS activo (idempotente; ya se añadió en <head>) */
document.documentElement.classList.add('js');


/* 17.2 · Diccionario de idiomas ES / EN ------------------------- */
const I18N = {
  es: {
    'page.title'   : 'Krypta_Tattoo | Ernesto Rodríguez Nariño',
    'nav.artista'  : 'Artista',
    'nav.galeria'  : 'Galería',
    'nav.tatuaje'  : 'Tatuaje',
    'nav.premios'  : 'Premios',
    'nav.contacto' : 'Contacto',

    'hero.eyebrow' : 'Santiago de Cuba',
    'hero.quote'   : '"Un estudio donde la pintura cobra alma, el grabado se convierte en memoria y el tatuaje es arte."',
    'hero.desc'    : 'Ernesto Rodríguez Nariño — artista plástico profesional. 5 años de creación visual y 3 años en arte corporal.',
    'hero.btn1'    : 'Ver Obra',
    'hero.btn2'    : 'Encargar Tatuaje',
    'hero.s1'      : 'Clientes',
    'hero.s2'      : 'Exposiciones',
    'hero.s3'      : 'Premios',

    'art.role'     : 'Artista Plástico · Santiago de Cuba',
    'art.eyebrow'  : 'El Artista',
    'art.title'    : 'Plástica, tinta<br>y pedagogía',
    'art.p1'       : 'Profesional dual con <strong style="color:var(--gold)">5 años de experiencia</strong> como artista plástico y <strong style="color:var(--gold)">3 años como tatuador</strong>.<br>Licenciatura en <strong style="color:var(--gold)">Enseñanza Artística.</strong><br>Especialización en Blackwork, Line Fine, Dotwork, Realismo, 3D',
    'art.quote'    : '"El talento como arte, el arte como oficio, el oficio como identidad."',

    'gal.eyebrow'  : 'Galería',
    'gal.title'    : 'Obra &amp; Piel',
    'gal.sub'      : 'Dibujo, Pintura, Grabado y Tatuaje — un mismo lenguaje.',
    'gal.close'    : 'Cerrar',

    'tat.eyebrow'  : 'Tatuaje',
    'tat.title'    : 'Estilos',
    'tat.realism'  : 'Realismo',
    'tat.minimalist':'Minimalista',
    'tat.dark'     : 'Dark/Gótico',
    'tat.japanese' : 'Japonés',
    'tat.tribal'   : 'Tribal',
    'tat.loading'  : 'Cargando muestras…',
    'tat.prev'     : 'Anterior',
    'tat.next'     : 'Siguiente',
    'tat.card.blackwork'      : 'Blackwork',
    'tat.card.blackwork.d'    : 'Líneas negras sólidas, relleno denso, geométrico.',
    'tat.card.realism'        : 'Realismo',
    'tat.card.realism.d'      : 'Hiperrealista, textura fotorrealista.',
    'tat.card.neotrad'        : 'Neotradicional',
    'tat.card.neotrad.d'      : 'Contornos gruesos, colores vivos.',
    'tat.card.minimalist'     : 'Minimalista',
    'tat.card.minimalist.d'   : 'Línea fina, delicado.',
    'tat.card.dark'           : 'Dark/Gótico',
    'tat.card.dark.d'         : 'Alto contraste, sombreado dramático.',
    'tat.card.3d'             : '3D',
    'tat.card.3d.d'           : 'Ilusión tridimensional.',
    'tat.card.dotwork'        : 'Dotwork',
    'tat.card.dotwork.d'      : 'Texturas por puntos, degradados delicados.',
    'tat.card.japanese'       : 'Japonés',
    'tat.card.japanese.d'     : 'Motivos tradicionales: koi, dragones, flor de cerezo.',
    'tat.card.tribal'         : 'Tribal',
    'tat.card.tribal.d'       : 'Formas negras sólidas, líneas curvas y simétricas.',
    'tat.card.fineline'       : 'Fine Line',
    'tat.card.fineline.d'     : 'Trazos finos y precisos, detalle minimalista.',

    'aw.eyebrow'   : 'RECONOCIMIENTOS',
    'aw.title'     : 'Premios',
    'aw.t1'        : '3er LUGAR',
    'aw.d1'        : 'CONCURSO NACIONAL DE TATUAJE.',
    'aw.t2'        : 'GRAN PREMIO',
    'aw.d2'        : 'BIENAL DE ARTE JOVEN',
    'aw.t3'        : 'PREMIO',
    'aw.d3'        : 'ACADEMIA PROFESIONAL DE ARTES PLÁSTICAS',
    'aw.t4'        : 'MENCIÓN<br>HONORÍFICA',
    'aw.d4'        : 'ACADEMIA PROFESIONAL DE ARTES PLÁSTICAS.',

    'res.eyebrow'  : 'Reserva',
    'res.title'    : 'Encargar Tatuaje',
    'res.sub'      : 'Cuéntame tu idea. Te responderé con un boceto y disponibilidad.',
    'res.name'     : 'Nombre',
    'res.phone'    : 'Teléfono',
    'res.email'    : 'Correo electrónico',
    'res.style'    : '— Estilo —',
    'res.date'     : 'Fecha preferida',
    'res.msg'      : 'Describe tu idea y el tamaño del tatuaje',
    'res.send'     : 'Enviar Solicitud',
    'res.channels' : 'escríbeme directamente',

    'ch.sms'       : 'SMS',
    'ch.call'      : 'Llamar',

    'trust.hyg'    : 'Higiene certificada',
    'trust.hygTxt' : 'Material esterilizado y desechable en cada sesión.',
    'trust.loc'    : 'Estudio',
    'trust.locTxt' : 'Santiago de Cuba.',
    'trust.hrs'    : 'Horario',
    'trust.hrsTxt' : 'Lunes a sábado, previa cita.',

    'foot.rights'  : 'Todos los derechos reservados'
  },
  en: {
    'page.title'   : 'Krypta_Tattoo | Ernesto Rodríguez Nariño',
    'nav.artista'  : 'Artist',
    'nav.galeria'  : 'Gallery',
    'nav.tatuaje'  : 'Tattoo',
    'nav.premios'  : 'Awards',
    'nav.contacto' : 'Contact',

    'hero.eyebrow' : 'Santiago de Cuba',
    'hero.quote'   : '"A studio where tattoo becomes art, engraving becomes memory and painting gains soul."',
    'hero.desc'    : 'Ernesto Rodríguez Nariño — professional visual artist. 5 years of visual creation and 3 years in body art.',
    'hero.btn1'    : 'View Work',
    'hero.btn2'    : 'Commission Tattoo',
    'hero.s1'      : 'Clients',
    'hero.s2'      : 'Exhibitions',
    'hero.s3'      : 'Awards',

    'art.role'     : 'Visual Artist · Santiago de Cuba',
    'art.eyebrow'  : 'The Artist',
    'art.title'    : 'Visual arts, ink<br>and pedagogy',
    'art.p1'       : 'Dual professional with <strong style="color:var(--gold)">5 years of experience</strong> as a visual artist and <strong style="color:var(--gold)">3 years as a tattooist</strong>.<br>Degree in <strong style="color:var(--gold)">Art Education.</strong><br>Specialization in Blackwork, Line Fine, Dotwork, Realism, 3D',
    'art.quote'    : '"Talent as art, art as craft, craft as identity."',

    'gal.eyebrow'  : 'Gallery',
    'gal.title'    : 'Work &amp; Skin',
    'gal.sub'      : 'Drawing, Painting, Engraving and Tattoo — one same language.',
    'gal.close'    : 'Close',

    'tat.eyebrow'  : 'Tattoo',
    'tat.title'    : 'Styles',
    'tat.realism'  : 'Realism',
    'tat.minimalist':'Minimalist',
    'tat.dark'     : 'Dark/Gothic',
    'tat.japanese' : 'Japanese',
    'tat.tribal'   : 'Tribal',
    'tat.loading'  : 'Loading samples…',
    'tat.prev'     : 'Previous',
    'tat.next'     : 'Next',
    'tat.card.blackwork'      : 'Blackwork',
    'tat.card.blackwork.d'    : 'Solid black lines, dense fill, geometric.',
    'tat.card.realism'        : 'Realism',
    'tat.card.realism.d'      : 'Hyperrealistic, photorealistic texture.',
    'tat.card.neotrad'        : 'Neo-Traditional',
    'tat.card.neotrad.d'      : 'Bold outlines, vivid colors.',
    'tat.card.minimalist'     : 'Minimalist',
    'tat.card.minimalist.d'   : 'Fine line, delicate.',
    'tat.card.dark'           : 'Dark/Gothic',
    'tat.card.dark.d'         : 'High contrast, dramatic shading.',
    'tat.card.3d'             : '3D',
    'tat.card.3d.d'           : 'Three-dimensional illusion.',
    'tat.card.dotwork'        : 'Dotwork',
    'tat.card.dotwork.d'      : 'Dot textures, delicate gradients.',
    'tat.card.japanese'       : 'Japanese',
    'tat.card.japanese.d'     : 'Traditional motifs: koi, dragons, cherry blossom.',
    'tat.card.tribal'         : 'Tribal',
    'tat.card.tribal.d'       : 'Solid black shapes, curved symmetrical lines.',
    'tat.card.fineline'       : 'Fine Line',
    'tat.card.fineline.d'     : 'Thin precise strokes, minimalist detail.',

    'aw.eyebrow'   : 'RECOGNITIONS',
    'aw.title'     : 'Awards',
    'aw.t1'        : '3RD PLACE',
    'aw.d1'        : 'NATIONAL TATTOO COMPETITION.',
    'aw.t2'        : 'GRAND PRIZE',
    'aw.d2'        : 'YOUNG ART BIENNIAL',
    'aw.t3'        : 'AWARD',
    'aw.d3'        : 'PROFESSIONAL ACADEMY OF VISUAL ARTS',
    'aw.t4'        : 'HONORABLE<br>MENTION',
    'aw.d4'        : 'PROFESSIONAL ACADEMY OF VISUAL ARTS.',

    'res.eyebrow'  : 'Booking',
    'res.title'    : 'Commission Tattoo',
    'res.sub'      : 'Tell me your idea. I will reply with a sketch and availability.',
    'res.name'     : 'Name',
    'res.phone'    : 'Phone',
    'res.email'    : 'Email',
    'res.style'    : '— Style —',
    'res.date'     : 'Preferred date',
    'res.msg'      : 'Describe your idea and the size of the tattoo',
    'res.send'     : 'Send Request',
    'res.channels' : 'write to me directly',

    'ch.sms'       : 'SMS',
    'ch.call'      : 'Call',

    'trust.hyg'    : 'Certified hygiene',
    'trust.hygTxt' : 'Sterilized, single-use material in every session.',
    'trust.loc'    : 'Studio',
    'trust.locTxt' : 'Santiago de Cuba.',
    'trust.hrs'    : 'Hours',
    'trust.hrsTxt' : 'Monday to Saturday, by appointment.',

    'foot.rights'  : 'All rights reserved'
  }
};


/* 17.3 · applyLang(lang) --------------------------------------- */
function applyLang(lang){
  var dict = I18N[lang] || I18N.es;
  document.documentElement.lang = lang;
  if (dict['page.title']) document.title = dict['page.title'];

  document.querySelectorAll('[data-i18n]').forEach(function(el){
    var key = el.dataset.i18n;
    if (dict[key] != null) el.innerHTML = dict[key];
  });

  document.querySelectorAll('[data-i18n-ph]').forEach(function(el){
    var key = el.dataset.i18nPh;
    if (dict[key] != null) el.placeholder = dict[key];
  });

  document.querySelectorAll('.lang-btn').forEach(function(b){
    var active = b.dataset.lang === lang;
    b.classList.toggle('active', active);
    b.setAttribute('aria-pressed', active ? 'true' : 'false');
  });

  try { localStorage.setItem('krypta-lang', lang); } catch(e){}
}


/* 17.4 · Año dinámico del footer -------------------------------- */
(function(){
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();


/* 17.5 · Header sticky al hacer scroll -------------------------- */
(function(){
  var header = document.getElementById('siteHeader');
  if (!header) return;
  var onScroll = function(){
    header.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();


/* 17.6 · Reveal on scroll  (IntersectionObserver) --------------- */
(function(){
  var els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    els.forEach(function(el){ el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.05, rootMargin: '0px 0px 120px 0px' });
  els.forEach(function(el){ io.observe(el); });
})();


/* 17.7 · Lightbox  (modal galería) ------------------------------ */
(function(){
  var lb  = document.getElementById('lightbox');
  var img = lb && lb.querySelector('img');
  var btn = lb && lb.querySelector('.lb-close');
  if (!lb || !img) return;

  function open(src, alt){
    img.src = src;
    img.alt = alt || '';
    lb.classList.add('open');
    lb.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
  }
  function close(){
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
    img.src = '';
  }

  document.querySelectorAll('#galeria .art-card').forEach(function(card){
    var thumb = card.querySelector('img');
    if (!thumb) return;
    var full = thumb.dataset.full || thumb.src;
    var alt  = thumb.alt || '';
    card.addEventListener('click', function(){
      if (card.classList.contains('img-error')) return;
      open(full, alt);
    });
    card.addEventListener('keydown', function(e){
      if ((e.key === 'Enter' || e.key === ' ') && !card.classList.contains('img-error')) {
        e.preventDefault();
        open(full, alt);
      }
    });
  });

  if (btn) btn.addEventListener('click', close);
  lb.addEventListener('click', function(e){ if (e.target === lb) close(); });
  document.addEventListener('keydown', function(e){
    if (e.key === 'Escape' && lb.classList.contains('open')) close();
  });
})();


/* 17.8 · Formulario de reserva ---------------------------------- */
(function(){
  var form = document.getElementById('reserveForm');
  var note = document.getElementById('formNote');
  if (!form) return;
  form.addEventListener('submit', function(e){
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    if (note) {
      note.classList.add('show');
      setTimeout(function(){ note.classList.remove('show'); }, 6000);
    }
    form.reset();
  });

  /* Placeholder del campo fecha (input[type=date] no tiene placeholder nativo) */
  var dateInput = document.getElementById('rDate');
  if (dateInput){
    var update = function(){
      dateInput.classList.toggle('has-value', !!dateInput.value);
    };
    dateInput.addEventListener('input', update);
    dateInput.addEventListener('change', update);
    form.addEventListener('reset', function(){ setTimeout(update, 0); });
    update();   /* estado inicial */
  }
})();


/* 17.9 · Selector de idioma  (botones + estado persistente) ----- */
(function(){
  var btns = document.querySelectorAll('.lang-btn');
  btns.forEach(function(btn){
    btn.addEventListener('click', function(){
      applyLang(btn.dataset.lang || 'es');
    });
  });

  var initial = 'es';
  try {
    var saved = localStorage.getItem('krypta-lang');
    if (saved === 'es' || saved === 'en') initial = saved;
  } catch(e){}
  applyLang(initial);
})();


/* 17.10 · Efecto "lit" de la navegación marquesina -------------- */
(function () {
  var nav = document.querySelector('.nav-links');
  if (!nav) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var links = nav.querySelectorAll('.nav-track a');
  var state = new WeakMap();
  var raf = null;

  function tick() {
    var nr = nav.getBoundingClientRect();
    var cx = nr.left + nr.width / 2;
    var threshold = Math.max(40, nr.width * 0.08);

    links.forEach(function(a){
      var r = a.getBoundingClientRect();

      if (r.right < nr.left - 30 || r.left > nr.right + 30) {
        if (state.get(a)) { a.classList.remove('lit'); state.set(a, false); }
        return;
      }

      var ac = r.left + r.width / 2;
      var lit = Math.abs(ac - cx) < threshold;
      if (lit !== state.get(a)) {
        a.classList.toggle('lit', lit);
        state.set(a, lit);
      }
    });

    raf = requestAnimationFrame(tick);
  }

  var io = new IntersectionObserver(function(entries){
    var vis = entries[0].isIntersecting;
    if (vis && !raf) {
      raf = requestAnimationFrame(tick);
    } else if (!vis && raf) {
      cancelAnimationFrame(raf);
      raf = null;
    }
  }, { threshold: 0 });
  io.observe(nav);
})();

/* 17.11 · Cuadro showcase de estilos + visor fullscreen ---------
   IMPORTANTE: los folder apuntan a assets/img/galeria/estilos/<estilo>/
   (según la estructura solicitada). Cada estilo debe tener imágenes
   numeradas 01.jpg, 02.jpg, ... hasta 20 como máximo.
   ----------------------------------------------------------------- */
(function(){
  var STYLE_FOLDERS = {
    'blackwork':      { label: 'Blackwork',       folder: 'assets/img/galeria/estilos/blackwork/' },
    'neotradicional': { label: 'Neo-Traditional', folder: 'assets/img/galeria/estilos/neotradicional/' },
    'fineline':       { label: 'Fine Line',       folder: 'assets/img/galeria/estilos/fineline/' },
    'dotwork':        { label: 'Dotwork',         folder: 'assets/img/galeria/estilos/dotwork/' },
    '3d':             { label: '3D',              folder: 'assets/img/galeria/estilos/3d/' },
    'realismo':       { label: 'Realismo',        folder: 'assets/img/galeria/estilos/realismo/' },
    'minimalista':    { label: 'Minimalista',     folder: 'assets/img/galeria/estilos/minimalista/' },
    'dark-gotico':    { label: 'Dark/Gótico',     folder: 'assets/img/galeria/estilos/dark-gotico/' },
    'japones':        { label: 'Japonés',         folder: 'assets/img/galeria/estilos/japones/' },
    'tribal':         { label: 'Tribal',          folder: 'assets/img/galeria/estilos/tribal/' }
  };

/* Listados explícitos (opcional). Vacío = auto-descubre 01..20
     probando .jpg / .jpeg / .png / .webp.
     Ejemplo:
     STYLE_IMAGES_EXPLICIT['blackwork'] = [
       'assets/img/galeria/estilos/blackwork/mariposa.jpg',
       'assets/img/galeria/estilos/blackwork/calavera.jpg'
     ]; */
  var STYLE_IMAGES_EXPLICIT = {};

  function discoverImages(styleKey){
    var explicit = STYLE_IMAGES_EXPLICIT[styleKey];
    if (explicit && explicit.length) return Promise.resolve(explicit.slice());
    var folder = STYLE_FOLDERS[styleKey].folder;
    var found = [];
    var i = 1;
    var EXTS = ['.jpg', '.jpeg', '.png', '.webp'];
    return new Promise(function(resolve){
      function tryNum(){
        if (i > 20) return resolve(found);
        var num = String(i).padStart(2,'0');
        var e = 0;
        (function tryExt(){
          if (e >= EXTS.length){ i++; return tryNum(); }
          var path = folder + num + EXTS[e];
          var img = new Image();
          img.onload  = function(){ found.push(path); i++; tryNum(); };
          img.onerror = function(){ e++; tryExt(); };
          img.src = path;
        })();
      }
      tryNum();
    });
  }

  var styleImages  = {};
  var showcaseQueue = [];
  var showcaseIdx  = 0;
  var showcaseTimer = null;
  var showcaseVisible = false;
  var viewerOpen = false;

  var stage   = document.getElementById('styleStage');
  var caption = document.getElementById('styleStageCaption');
  var dotsBox = document.getElementById('styleDots');
  var cardBtns = document.querySelectorAll('.style-card-btn');

  var keys = Object.keys(STYLE_FOLDERS);
  Promise.all(keys.map(function(k){
    return discoverImages(k).then(function(imgs){
      styleImages[k] = imgs;
      imgs.forEach(function(p){ showcaseQueue.push({ styleKey: k, path: p }); });
    });
  })).then(function(){
    var empty = stage && stage.querySelector('.style-stage-empty');
    if (!showcaseQueue.length){
      if (empty) empty.textContent = 'Aún no hay muestras cargadas. Añade imágenes en assets/img/galeria/estilos/<estilo>/.';
      return;
    }
    if (empty) empty.remove();
    if (showcaseVisible) startShowcase();
  });

  function showSlide(idx){
    if (!stage || !showcaseQueue.length) return;
    var slide = showcaseQueue[idx];
    if (!slide) return;

    var active = stage.querySelector('img.active');
    var img = document.createElement('img');
    img.src = slide.path;
    img.alt = STYLE_FOLDERS[slide.styleKey].label;
    img.setAttribute('aria-hidden','true');
    stage.appendChild(img);

    requestAnimationFrame(function(){
      if (active) active.classList.remove('active');
      img.classList.add('active');
    });

    if (active) setTimeout(function(){ active.remove(); }, 1500);

    var nxt = showcaseQueue[(idx + 1) % showcaseQueue.length];
    if (nxt){ var pre = new Image(); pre.src = nxt.path; }

    if (caption) caption.textContent = STYLE_FOLDERS[slide.styleKey].label;
    Array.prototype.forEach.call(cardBtns, function(b){
      b.classList.toggle('active', b.dataset.style === slide.styleKey);
    });

    if (dotsBox){
      dotsBox.innerHTML = '';
      var total = showcaseQueue.length;
      var shown = Math.min(total, 12);
      for (var d = 0; d < shown; d++){
        var dot = document.createElement('span');
        var on = (d === Math.round(idx * shown / total));
        dot.style.cssText = 'width:6px;height:6px;border-radius:50%;transition:background .4s;' +
                            'background:' + (on ? 'var(--gold)' : 'rgba(201,169,97,.25)') +
                            ';box-shadow:' + (on ? '0 0 8px rgba(201,169,97,.7)' : 'none');
        dotsBox.appendChild(dot);
      }
    }
  }

 function startShowcase(){
    if (showcaseTimer || !showcaseQueue.length) return;
    showSlide(showcaseIdx);
    showcaseTimer = setInterval(function(){
      showcaseIdx = (showcaseIdx + 1) % showcaseQueue.length;
      showSlide(showcaseIdx);
    }, 3500);
  }
  function stopShowcase(){
    if (showcaseTimer){ clearInterval(showcaseTimer); showcaseTimer = null; }
  }

  var viewer    = document.getElementById('styleViewer');
  var svImg     = document.getElementById('svImg');
  var svClose   = document.getElementById('svClose');
  var svNext    = document.getElementById('svNext');
  var svPrev    = document.getElementById('svPrev');
  var svCounter = document.getElementById('svCounter');
  var svTitle   = document.getElementById('svTitle');

  var currentStyle = null;
  var currentIdx   = 0;
  var lastBtn      = null;

  function openViewer(styleKey){
    var imgs = styleImages[styleKey];
    if (!imgs || !imgs.length) return;
    currentStyle = styleKey;
    currentIdx = 0;
    viewerOpen = true;
    if (svTitle) svTitle.textContent = STYLE_FOLDERS[styleKey].label;
    viewer.classList.add('open');
    viewer.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
    stopShowcase();
    renderViewerImage();
    Array.prototype.forEach.call(
      document.querySelectorAll('.style-card-btn'),
      function(cb){ cb.classList.toggle('active', cb.dataset.style === styleKey); }
    );
    if (svClose) svClose.focus();
  }
  function closeViewer(){
    viewer.classList.remove('open');
    viewer.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
    currentStyle = null;
    viewerOpen = false;
    document.querySelectorAll('.style-card-btn.active').forEach(function(cb){
      cb.classList.remove('active');
    });
    if (showcaseVisible) startShowcase();
    if (lastBtn) lastBtn.focus();
  }
  function renderViewerImage(){
    if (!currentStyle) return;
    var imgs = styleImages[currentStyle];
    var path = imgs[currentIdx];
    svImg.classList.remove('loaded');
    svImg.onload  = function(){ svImg.classList.add('loaded'); };
    svImg.onerror = function(){ svImg.classList.add('loaded'); };
    svImg.src = path;
    svImg.alt = STYLE_FOLDERS[currentStyle].label + ' — ' + (currentIdx+1) + '/' + imgs.length;
    if (svCounter) svCounter.textContent = (currentIdx+1) + ' / ' + imgs.length;
  }
  function nextImage(){
    if (!currentStyle) return;
    var imgs = styleImages[currentStyle];
    currentIdx = (currentIdx + 1) % imgs.length;
    renderViewerImage();
  }
  function prevImage(){
    if (!currentStyle) return;
    var imgs = styleImages[currentStyle];
    currentIdx = (currentIdx - 1 + imgs.length) % imgs.length;
    renderViewerImage();
  }

  var cardsBox = document.getElementById('styleCards');
  if (cardsBox){
    cardsBox.addEventListener('click', function(e){
      var btn = e.target.closest('.style-card-btn');
      if (!btn) return;
      lastBtn = btn;
      openViewer(btn.dataset.style);
    });
  }
  if (svClose) svClose.addEventListener('click', closeViewer);
  if (svNext)  svNext.addEventListener('click', nextImage);
  if (svPrev)  svPrev.addEventListener('click', prevImage);
  if (viewer){
    viewer.addEventListener('click', function(e){
      if (e.target === viewer) closeViewer();
    });
  }
  document.addEventListener('keydown', function(e){
    if (!viewerOpen) return;
    if (e.key === 'Escape') closeViewer();
    else if (e.key === 'ArrowRight') nextImage();
    else if (e.key === 'ArrowLeft')  prevImage();
  });

  (function(){
    if (!viewer) return;
    var x0 = null, y0 = null;
    viewer.addEventListener('touchstart', function(e){
      x0 = e.touches[0].clientX; y0 = e.touches[0].clientY;
    }, { passive: true });
    viewer.addEventListener('touchend', function(e){
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      var dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)){
        if (dx < 0) nextImage(); else prevImage();
      }
      x0 = y0 = null;
    }, { passive: true });
  })();

  var tatuajeSection = document.getElementById('tatuaje');
  if (tatuajeSection && 'IntersectionObserver' in window){
    var io = new IntersectionObserver(function(entries){
      var vis = entries[0].isIntersecting;
      showcaseVisible = vis;
      if (!vis) stopShowcase();
      else if (vis && !viewerOpen) startShowcase();
    }, { threshold: 0.1 });
    io.observe(tatuajeSection);
  } else {
    showcaseVisible = true;
    startShowcase();
  }
})(); 