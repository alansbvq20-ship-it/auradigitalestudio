/* ============================================================
   Aura Digital Estudio — js/app.js
   Se carga en todas las páginas (index, privacidad, 404): cada bloque
   comprueba que existan sus elementos antes de ejecutarse.
   ============================================================ */

/* ===== PROYECTOS (Portfolio) =====
   Si el array está vacío, la sección "Proyectos" y su link del menú no se muestran.
   Para agregar un proyecto, copiá el ejemplo comentado, sacale las // y completalo:
     tipo:     etiqueta del tipo de proyecto (ej.: "Sistema web", "App a medida"); si falta se usa servicio: "Code" | "AI"
     dispositivo: "desktop" (captura de escritorio, marco de navegador) o "mobile" (celular)
     imagen:   ruta a una captura (.webp o .jpg) dentro de img/proyectos/ + alt: su descripción
     capturas: alternativa a imagen/alt, varias: [{ src: "...", alt: "...", w, h }, ...] (lightbox con flechas)
     marcoPropio: true si las capturas ya traen marco de celular (no se les agrega otro)
     miniatura: recorte para la tarjeta (760×520, .webp) en img/proyectos/; si falta se usa la primera captura
     desafio / solucion: una frase cada uno
     resultado: opcional; solo se muestra en el detalle si tiene texto (no inventar datos)
     link:     URL del proyecto o caso (opcional)
*/
const PROYECTOS = [
  {
    cliente: "SICO Technologies — Sistema Integral de Coordinación Operativa",
    tipo: "App a medida",
    dispositivo: "mobile",
    miniatura: "img/proyectos/mini-sico.webp", /* recorte de la parte importante (760×520) para la tarjeta */
    marcoPropio: true, /* las capturas ya traen marco de celular y fondo transparente: no se les agrega otro */
    link: "https://sico-technologies.vercel.app/",
    desafio: "Coordinar en segundos la respuesta de los bomberos ante una emergencia: quién va, a dónde y cuánto tarda.",
    solucion: "App de despacho con interfaz para el bombero y panel para el operador: geolocalización de cada bombero en tiempo real, seguimiento de las unidades en camino, respuesta inmediata a la convocatoria, tiempo estimado de llegada, estado de la intervención y avisos segmentados por destacamento.",
    resultado: "Mejoró el despacho de unidades y los tiempos de respuesta, y se optimizó el uso de los recursos.", /* opcional: se muestra en el detalle solo si tiene texto (datos reales, sin inventar) */
    capturas: [
      { src: "img/proyectos/sico-bombero.webp", w: 360, h: 654, alt: "SICO: interfaz del bombero con su perfil, intervención activa y estadísticas" },
      { src: "img/proyectos/sico-operador.webp", w: 360, h: 647, alt: "SICO: panel del operador con la intervención en curso, personal en camino, distancia y tiempo estimado de llegada" },
      { src: "img/proyectos/sico-respuesta.webp", w: 340, h: 579, alt: "SICO: respuesta inmediata del bombero ante un aviso de emergencia" },
      { src: "img/proyectos/sico-avisos.webp", w: 340, h: 579, alt: "SICO: formulario de nuevo aviso con mensaje, destinatario y destino" },
      { src: "img/proyectos/sico-intervencion.webp", w: 340, h: 579, alt: "SICO: estado de la intervención en curso" }
    ]
  },
  {
    cliente: "Le Bloc — Liquidación de sueldos",
    tipo: "App a medida",
    dispositivo: "mobile",
    miniatura: "img/proyectos/mini-lebloc.webp", /* recorte de la parte importante (760×520) para la tarjeta */
    desafio: "Liquidar sueldos todos los meses sin planillas ni errores de cálculo.",
    solucion: "App que calcula sueldos con descuentos de ley, genera recibos en PDF, exporta a Excel y gestiona aguinaldo y vacaciones.",
    resultado: "", /* opcional: se muestra en el detalle solo si tiene texto (datos reales, sin inventar) */
    capturas: [
      { src: "img/proyectos/lebloc-sueldos-liquidacion.jpg", w: 720, h: 1321, alt: "App de liquidación de sueldos de Le Bloc en el celular: liquidación mensual" },
      { src: "img/proyectos/lebloc-sueldos-recibos.jpg", w: 720, h: 1321, alt: "App de liquidación de sueldos de Le Bloc en el celular: recibos de sueldo" },
      { src: "img/proyectos/lebloc-sueldos-mas.jpg", w: 720, h: 1321, alt: "App de liquidación de sueldos de Le Bloc en el celular: más opciones, aguinaldo y vacaciones" },
      { src: "img/proyectos/lebloc-sueldos-empleados.jpg", w: 720, h: 1321, alt: "App de liquidación de sueldos de Le Bloc en el celular: listado de empleados" }
    ]
  },
  {
    cliente: "Atelier Dulce — Costos y cotizaciones",
    tipo: "App a medida",
    dispositivo: "mobile",
    miniatura: "img/proyectos/mini-atelier.webp", /* recorte de la parte importante (760×520) para la tarjeta */
    desafio: "Saber cuánto cuesta realmente cada receta y cotizar sin errores, con precios de insumos que cambian todo el tiempo.",
    solucion: "App que calcula el costo de cada receta a partir de los insumos y lo actualiza solo cuando cambia un precio, con cotizador, plan de producción diario y stock con historial de movimientos.",
    resultado: "", /* opcional: se muestra en el detalle solo si tiene texto (datos reales, sin inventar) */
    capturas: [
      { src: "img/proyectos/atelier-dulce-inicio.jpg", w: 720, h: 1321, alt: "App de Atelier Dulce en el celular: inicio con cantidad de insumos, recetas y cotizaciones, y últimas cotizaciones" },
      { src: "img/proyectos/atelier-dulce-insumos.jpg", w: 720, h: 1435, alt: "App de Atelier Dulce en el celular: listado de insumos con sus precios" },
      { src: "img/proyectos/atelier-dulce-recetas.jpg", w: 720, h: 1435, alt: "App de Atelier Dulce en el celular: recetas con su costo calculado" },
      { src: "img/proyectos/atelier-dulce-produccion.jpg", w: 720, h: 1435, alt: "App de Atelier Dulce en el celular: plan de producción diario" },
      { src: "img/proyectos/atelier-dulce-stock.jpg", w: 720, h: 1435, alt: "App de Atelier Dulce en el celular: stock inicial y pestañas de materia prima, productos y movimientos" }
    ]
  },
  {
    cliente: "Enclave Reserva — Tienda y gestión de pedidos",
    tipo: "App a medida",
    dispositivo: "mobile",
    miniatura: "img/proyectos/mini-enclave.webp", /* recorte de la parte importante (760×520) para la tarjeta */
    desafio: "Vender vinos online y administrar pedidos y cobros desde el celular.",
    solucion: "App de gestión con catálogo, pedidos, ventas y apertura/pausa de la tienda.",
    resultado: "", /* opcional: se muestra en el detalle solo si tiene texto (datos reales, sin inventar) */
    /* Varias capturas: se muestran lado a lado y el lightbox permite pasar de una a otra */
    capturas: [
      { src: "img/proyectos/enclave-productos-800.jpg", alt: "App de Enclave Reserva en el celular: catálogo de productos con precios" },
      { src: "img/proyectos/enclave-pedidos-800.jpg", alt: "App de Enclave Reserva en el celular: pedidos por catálogo y particulares" },
      { src: "img/proyectos/enclave-ventas-800.jpg", alt: "App de Enclave Reserva en el celular: resumen de ventas y cobros" }
    ]
  },
  {
    cliente: "SOS Baterías — Centro de operaciones",
    tipo: "Sistema web",
    dispositivo: "desktop",
    miniatura: "img/proyectos/mini-sos-baterias.webp", /* recorte de la parte importante (760×520) para la tarjeta */
    desafio: "Coordinar los móviles de auxilio y los turnos del día.",
    solucion: "Panel en tiempo real con estado de cada móvil, agenda visual y alertas de atrasos.",
    resultado: "", /* opcional: se muestra en el detalle solo si tiene texto (datos reales, sin inventar) */
    imagen: "img/proyectos/sos-baterias-operaciones.jpg",
    alt: "Centro de operaciones de SOS Baterías con el estado de cada móvil y los servicios del día"
  },
  {
    cliente: "NEXO Roverano — CRM comercial",
    tipo: "Sistema web",
    dispositivo: "desktop",
    miniatura: "img/proyectos/mini-nexo-roverano.webp", /* recorte de la parte importante (760×520) para la tarjeta */
    desafio: "Hacer seguimiento de clientes y oportunidades de venta.",
    solucion: "Tablero con pipeline, embudo de conversión, alertas de clientes inactivos, tickets y stock.",
    resultado: "", /* opcional: se muestra en el detalle solo si tiene texto (datos reales, sin inventar) */
    imagen: "img/proyectos/nexo-roverano-tablero-oscuro.jpg",
    alt: "Tablero comercial de NEXO Roverano con leads, tasa de conversión, tickets y alertas de clientes sin comprar"
  },
  {
    cliente: "Somos Roverano — Sistema de Recursos Humanos",
    tipo: "Sistema web",
    dispositivo: "desktop",
    miniatura: "img/proyectos/mini-somos-roverano.webp", /* recorte de la parte importante (760×520) para la tarjeta */
    desafio: "Gestionar recibos de sueldo, vacaciones, licencias y firma digital de los empleados.",
    solucion: "Plataforma web con panel de administración, seguimiento de conformidad de recibos y validación de identidad.",
    resultado: "", /* opcional: se muestra en el detalle solo si tiene texto (datos reales, sin inventar) */
    imagen: "img/proyectos/somos-roverano-oscuro.jpg",
    alt: "Inicio de Somos Roverano: empleados, seguimiento de recibos, vacaciones, licencias e identidad"
  }
];

/* ===== NÚMEROS DE IMPACTO =====
   Franja de cifras bajo el hero. Se muestran solo las que tengan un valor real:
   mientras el valor diga [Completar] se oculta, y si ninguna está completa se oculta toda la franja.
   Ej.: { valor: "+25", etiqueta: "Proyectos entregados" }  */
const STATS = [
  { valor: "[Completar]", etiqueta: "Proyectos entregados" },
  { valor: "[Completar]", etiqueta: "Años de experiencia" },
  { valor: "[Completar]", etiqueta: "Clientes" },
  { valor: "[Completar]", etiqueta: "Satisfacción de clientes" }
];

/* ===== CLIENTES ("Confían en nosotros") =====
   Logos de clientes reales (con su permiso). Vacío = la franja no se muestra.
   Ej.: { nombre: "Cliente", logo: "img/clientes/cliente.svg", link: "https://www.ejemplo.com" } (link opcional) */
const CLIENTES = [
  { nombre: "Le Bloc", logo: "img/clientes/lebloc.png" },
  { nombre: "Roverano", logo: "img/clientes/roverano.png" },
  { nombre: "SBVQ", logo: "img/clientes/sbvq.jpg" },
  { nombre: "Enclave", logo: "img/clientes/enclave.jpeg" }
];

/* ===== SERVICIOS ACTIVOS =====
   Qué servicios se ofrecen hoy: Code (desarrollo web y apps) y AI (automatización con IA).
   Un servicio en false oculta su tarjeta en Servicios (`[data-servicio]` en index.html). */
const SERVICIOS_ACTIVOS = { Code: true, AI: true };

/* ===== PRECIOS (sección "Precios") =====
   Todos los valores se editan acá. Precios en dólares (USD).
   tipoDolar:  "oficial" | "blue" | "bolsa" (MEP). Se consulta https://dolarapi.com/v1/dolares/{tipoDolar} y se usa "venta".
   cuotas:     cantidad de cuotas que se muestra bajo cada precio (precio / cuotas, redondeado hacia arriba a USD enteros).
   desde:      true = el precio se muestra como "Desde USD X".
   destacado:  true = tarjeta marcada como "Recomendado".
   entrega:    plazo estimado de entrega que se muestra en la tarjeta ("Entrega estimada: …"). Ajustalo a gusto.
   express:    extra opcional del paquete (casilla en la tarjeta): { etiqueta, usd (se suma al precio), entrega (reemplaza el plazo) }.
   incluyeTodas: texto que se muestra debajo de las tarjetas.
   mantenimiento: agregado mensual (sin cuotas); opcional, salvo en los paquetes con mantObligatorio: true (apps móviles).
   ia:         grupo "Aura AI" debajo de los paquetes de Code: { titulo, paquetes (misma estructura), abono (OBLIGATORIO, mensual, sin cuotas), nota }.
   Si la cotización no carga, se muestran solo los precios en USD. */
const PRECIOS = {
  tipoDolar: "oficial",
  cuotas: 3,
  cartel: "",
  incluyeTodas: "Todas las webs incluyen SEO inicial, diseño adaptado a celular y formulario de contacto.",
  paquetes: [
    {
      nombre: "Landing Page", usd: 50, desde: true, destacado: false, entrega: "2 semanas",
      express: { etiqueta: "Entrega express en 1 semana", usd: 30, entrega: "1 semana" },
      descripcion: "Web de una página para presentar tu negocio.",
      incluye: ["Web de una sola página"]
    },
    {
      nombre: "Web Institucional", usd: 80, desde: true, destacado: true, entrega: "4 semanas",
      descripcion: "Tu empresa en la web, con varias secciones.",
      incluye: ["Varias secciones", "Formulario de contacto", "Dominio configurado"]
    },
    {
      nombre: "Tienda Online", usd: 100, desde: true, destacado: false, entrega: "desde 6 semanas",
      descripcion: "Vendé tus productos online, las 24 horas.",
      incluye: ["Catálogo de productos", "Carrito y pagos con Mercado Pago", "Envíos"]
    },
    {
      nombre: "Apps a Medida", usd: 150, desde: true, destacado: false, entrega: "desde 10 semanas", mantObligatorio: true,
      descripcion: "Apps de turnos, gestión y más, hechas para tu negocio.",
      incluye: ["Apps de turnos, gestión y más"],
      ejemplo: { texto: "Ejemplo: SICO, coordinación operativa para bomberos", enlace: "#proyectos" }
    }
  ],
  mantenimiento: { nombre: "Abono de mantenimiento", usd: 30, periodo: "mes", descripcion: "Hosting, actualizaciones y soporte. Obligatorio en las apps móviles." },
  /* Grupo propio de Aura AI (mismas claves que los paquetes de arriba). El abono es OBLIGATORIO con cualquiera de sus paquetes. */
  ia: {
    titulo: "Aura AI · Automatización con IA",
    abono: { nombre: "Abono Aura AI", usd: 25, periodo: "mes", descripcion: "Monitoreo, ajustes y soporte de tus automatizaciones." },
    nota: "Los costos de uso de terceros (plataforma de automatización, IA y mensajes de WhatsApp) se abonan aparte según el consumo.",
    paquetes: [
      {
        nombre: "Automatización simple", usd: 60, desde: true, destacado: false, entrega: "1 semana",
        descripcion: "Automatizá un proceso repetitivo.",
        incluye: ["Formulario → planilla o sistema", "Aviso automático por mail o WhatsApp"]
      },
      {
        nombre: "Recordatorios automáticos", usd: 70, desde: true, destacado: false, entrega: "desde 3 semanas",
        descripcion: "Tus clientes reciben el aviso a tiempo, sin que tengas que escribirles uno por uno.",
        incluye: ["Turnos, vencimientos o pagos", "Por WhatsApp o mail"]
      },
      {
        nombre: "Bot de WhatsApp o Instagram", usd: 90, desde: true, destacado: true, entrega: "desde 4 semanas",
        descripcion: "Respuestas automáticas a preguntas frecuentes, las 24 horas.",
        incluye: ["Respuestas automáticas", "Preguntas frecuentes", "Derivación a una persona"]
      },
      {
        nombre: "Integración con IA", usd: 120, desde: true, destacado: false, entrega: "desde 3 semanas",
        descripcion: "Tus sistemas conectados y más inteligentes.",
        incluye: ["Conexión entre tus herramientas", "Mensajes personalizados con IA"]
      }
    ]
  }
};

/* ===== CONFIGURACIÓN =====
   STUDIO_EMAIL:    adónde llegan las consultas.
   WEB3FORMS_KEY:   access key de web3forms.com. Sin key (o si el envío falla),
                    se ofrece enviar el mensaje desde el correo del cliente.
   WHATSAPP_CONTACTOS: formato internacional sin "+" ni espacios; cada uno con nombre, área y mensaje. */
const STUDIO_EMAIL = "sistemas@auradigitalestudio.com";
const WHATSAPP_CONTACTOS = [
  { nombre: "Alan", area: "Ventas y presupuestos", numero: "5491136552675", texto: "Hola Aura, quiero consultar por un proyecto" },
  { nombre: "Juan", area: "Soporte a clientes", numero: "5491151021590", texto: "Hola Juan, necesito soporte" }
];
const WEB3FORMS_KEY = "f3c9fb31-5fa3-41f8-85c4-c8fa948c1529";

(function () {
  "use strict";
  const $ = id => document.getElementById(id);
  const reduceMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* sin almacenamiento */ } }
  };

  /* ---------- Año del footer ---------- */
  document.querySelectorAll("[data-year]").forEach(el => { el.textContent = new Date().getFullYear(); });

  /* ---------- Proyectos (casos de éxito) ---------- */
  const SERV = { Code: "Aura Code", AI: "Aura AI" };
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };

  /* ---------- WhatsApp: botón flotante con menú de contactos + lista en Contacto ---------- */
  const waLink = c => "https://wa.me/" + c.numero + "?text=" + encodeURIComponent(c.texto).replace(/%2C/g, ",");
  const waContacts = WHATSAPP_CONTACTOS.filter(c => /^\d{10,15}$/.test(String(c.numero)));
  const waBtn = $("wa-btn"), waMenu = $("wa-menu"), waWrap = $("wa-wrap");
  if (waBtn && waMenu && waWrap && waContacts.length) {
    const closeMenu = focusBtn => {
      if (waMenu.hidden) return;
      waMenu.hidden = true;
      waBtn.setAttribute("aria-expanded", "false");
      if (focusBtn) waBtn.focus();
    };
    waContacts.forEach(c => {
      const a = el("a", "wa-item");
      a.href = waLink(c); a.target = "_blank"; a.rel = "noopener noreferrer";
      a.setAttribute("aria-label", c.nombre + ", " + c.area + " (se abre en una pestaña nueva)");
      a.appendChild(el("b", "", c.nombre));
      a.appendChild(el("span", "", c.area));
      a.addEventListener("click", () => closeMenu(false));
      waMenu.appendChild(a);
    });
    waBtn.addEventListener("click", () => {
      const open = waMenu.hidden;
      waMenu.hidden = !open;
      waBtn.setAttribute("aria-expanded", String(open));
      if (open) waMenu.querySelector("a").focus({ preventScroll: true });
    });
    document.addEventListener("click", e => { if (!waWrap.contains(e.target)) closeMenu(false); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(true); });
    waWrap.addEventListener("focusout", e => { if (!waMenu.hidden && e.relatedTarget && !waWrap.contains(e.relatedTarget)) closeMenu(false); });
    waWrap.hidden = false;
    document.body.classList.add("has-wa");
  }
  const waList = $("c-wa-list");
  if (waList && waContacts.length) {
    waContacts.forEach(c => {
      const a = el("a", "", c.nombre + " · " + c.area);
      a.href = waLink(c); a.target = "_blank"; a.rel = "noopener noreferrer";
      waList.appendChild(a);
    });
    waList.closest("li").hidden = false;
  }
  const safeUrl = u => u && !/^\s*(javascript|data|vbscript):/i.test(u);
  /* ---------- Lightbox: galería completa del proyecto + ficha (desafío y solución). Flechas, Escape y clic afuera cierran ---------- */
  const lightbox = (function () {
    let box, scroll, inner, fig, img, cap, count, prev, next, closeBtn, info, items = [], i = 0, opener = null;
    function build() {
      box = el("div", "lb"); box.hidden = true;
      box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-label", "Detalle del proyecto");
      scroll = el("div", "lb-scroll"); inner = el("div", "lb-inner");
      fig = el("figure", "lb-fig");
      img = el("img"); cap = el("figcaption", "lb-cap");
      fig.appendChild(img); fig.appendChild(cap);
      info = el("div", "lb-info");
      inner.append(fig, info); scroll.appendChild(inner);
      const mk = (cls, label, svg) => { const b = el("button", cls); b.type = "button"; b.setAttribute("aria-label", label); b.innerHTML = svg; return b; };
      closeBtn = mk("lb-btn lb-close", "Cerrar", '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18"/></svg>');
      prev = mk("lb-btn lb-prev", "Captura anterior", '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M15 5l-7 7 7 7"/></svg>');
      next = mk("lb-btn lb-next", "Captura siguiente", '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9 5l7 7-7 7"/></svg>');
      count = el("span", "lb-count");
      box.append(scroll, closeBtn, prev, next, count);
      document.body.appendChild(box);
      scroll.addEventListener("click", e => { if (e.target === scroll || e.target === inner || e.target === fig) close(); });
      closeBtn.addEventListener("click", close);
      prev.addEventListener("click", () => go(-1));
      next.addEventListener("click", () => go(1));
      document.addEventListener("keydown", e => {
        if (box.hidden) return;
        if (e.key === "Escape") { e.preventDefault(); close(); }
        else if (e.key === "ArrowLeft" && items.length > 1) go(-1);
        else if (e.key === "ArrowRight" && items.length > 1) go(1);
        else if (e.key === "Tab") { /* el foco queda dentro del diálogo */
          const f = [closeBtn, prev, next, info.querySelector("a")].filter(b => b && !b.hidden);
          const first = f[0], last = f[f.length - 1];
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
          else if (!box.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
        }
      });
    }
    function fill(p) {
      info.textContent = "";
      inner.classList.toggle("has-info", !!p);
      info.hidden = !p;
      if (!p) return;
      info.appendChild(el("span", "tag", p.tipo || SERV[p.servicio] || p.servicio || ""));
      info.appendChild(el("h3", "", p.cliente || ""));
      const dl = el("dl");
      [["Desafío", p.desafio], ["Solución", p.solucion], ["Resultado", p.resultado]].forEach(r => {
        if (!r[1] || !String(r[1]).trim()) return;
        const d = el("div"); d.appendChild(el("dt", "", r[0])); d.appendChild(el("dd", "", r[1])); dl.appendChild(d);
      });
      info.appendChild(dl);
      if (safeUrl(p.link)) {
        const a = el("a", "link", "Ver proyecto");
        a.href = p.link;
        if (/^https?:/i.test(p.link)) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
        a.setAttribute("aria-label", "Ver proyecto de " + (p.cliente || ""));
        info.appendChild(a);
      }
    }
    function show() {
      const it = items[i];
      img.src = it.src; img.alt = ""; /* el texto lo da el pie de foto visible (figcaption): así no se lee dos veces */
      cap.textContent = it.alt || "";
      const many = items.length > 1;
      prev.hidden = next.hidden = count.hidden = !many;
      count.textContent = (i + 1) + " / " + items.length;
    }
    function go(d) { i = (i + d + items.length) % items.length; show(); }
    function open(list, idx, from, proyecto) {
      if (!box) build();
      items = list; i = idx; opener = from || null;
      box.setAttribute("aria-label", proyecto && proyecto.cliente ? "Detalle: " + proyecto.cliente : "Captura ampliada");
      fill(proyecto);
      show(); box.hidden = false; scroll.scrollTop = 0;
      document.documentElement.classList.add("lb-open");
      closeBtn.focus();
    }
    function close() {
      box.hidden = true; img.removeAttribute("src");
      document.documentElement.classList.remove("lb-open");
      if (opener && document.contains(opener)) opener.focus();
    }
    return { open };
  })();

  /* ---------- Proyectos: carrusel horizontal (se oculta si PROYECTOS está vacío) ---------- */
  const projSection = $("proyectos");
  if (projSection && Array.isArray(PROYECTOS) && PROYECTOS.length) {
    const track = $("proj-grid"), prevBtn = $("proj-prev"), nextBtn = $("proj-next"), dotsBox = $("proj-dots"), carousel = $("proj-carousel");
    PROYECTOS.forEach(p => {
      const card = el("article", "case");
      const shots = (p.capturas && p.capturas.length ? p.capturas : (p.imagen ? [{ src: p.imagen, alt: p.alt }] : [])).filter(s => s && s.src);
      if (shots.length) {
        const mobile = p.dispositivo === "mobile";
        const media = el("div", "media " + (mobile ? "is-mobile" : "is-desktop") + (mobile && p.marcoPropio ? " bare" : "") + (p.miniatura ? " thumb" : ""));
        const s = shots[0];
        const img = el("img"); img.src = p.miniatura || s.src; img.alt = s.alt || ""; /* describe la captura; el botón de la tarjeta nombra el proyecto */
        if (p.miniatura) { img.width = 760; img.height = 520; } else if (s.w && s.h) { img.width = s.w; img.height = s.h; } else if (mobile) { img.width = 800; img.height = 1739; } else { img.width = 1600; img.height = 1000; }
        img.loading = "lazy"; img.decoding = "async";
        media.appendChild(img);
        if (shots.length > 1) { const m = el("span", "more", shots.length + " capturas"); m.setAttribute("aria-hidden", "true"); media.appendChild(m); }
        card.appendChild(media);
      }
      const body = el("div", "body");
      body.appendChild(el("span", "tag", p.tipo || SERV[p.servicio] || p.servicio || ""));
      const h = el("h3");
      const open = el("button", "case-open", p.cliente || ""); open.type = "button";
      open.setAttribute("aria-haspopup", "dialog");
      open.setAttribute("aria-label", "Ver detalle de " + (p.cliente || "el proyecto"));
      open.addEventListener("click", () => lightbox.open(shots, 0, open, p));
      h.appendChild(open); body.appendChild(h);
      if (p.desafio) body.appendChild(el("p", "desc", p.desafio));
      card.appendChild(body);
      track.appendChild(card);
    });

    const cards = Array.from(track.children);
    const scrollBehavior = () => (reduceMotion() ? "auto" : "smooth");
    const stepPx = () => cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : track.clientWidth;
    const perView = () => { const gap = cards.length > 1 ? stepPx() - cards[0].offsetWidth : 0; return Math.max(1, Math.floor((track.clientWidth + gap + 3) / Math.max(1, stepPx()))); };
    const stops = () => Math.max(1, cards.length - perView() + 1);
    const maxScroll = () => track.scrollWidth - track.clientWidth;
    let dots = [];
    function buildDots() {
      const n = stops();
      if (dots.length === n) return;
      dotsBox.textContent = ""; dots = [];
      for (let k = 0; k < n; k++) {
        const d = el("button", "car-dot"); d.type = "button";
        d.setAttribute("aria-label", "Ir a la posición " + (k + 1) + " de " + n);
        d.addEventListener("click", () => track.scrollTo({ left: k * stepPx(), behavior: scrollBehavior() }));
        dotsBox.appendChild(d); dots.push(d);
      }
      dotsBox.hidden = n < 2;
    }
    function sync() {
      buildDots();
      const x = track.scrollLeft, max = maxScroll();
      const atStart = x <= 3, atEnd = x >= max - 3;
      const toggle = (btn, off, other) => {
        if (btn.disabled === off) return;
        if (off && document.activeElement === btn) other.focus();
        btn.disabled = off;
      };
      toggle(prevBtn, atStart, nextBtn); toggle(nextBtn, atEnd, prevBtn);
      const idx = atEnd ? dots.length - 1 : Math.min(dots.length - 1, Math.round(x / stepPx()));
      dots.forEach((d, k) => { if (k === idx) d.setAttribute("aria-current", "true"); else d.removeAttribute("aria-current"); });
    }
    track.addEventListener("scroll", sync, { passive: true });
    addEventListener("resize", sync);
    prevBtn.addEventListener("click", () => track.scrollBy({ left: -stepPx(), behavior: scrollBehavior() }));
    nextBtn.addEventListener("click", () => track.scrollBy({ left: stepPx(), behavior: scrollBehavior() }));
    /* Teclado: flechas izquierda/derecha pasan de tarjeta en tarjeta (Tab también recorre cada una) */
    carousel.addEventListener("keydown", e => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const dir = e.key === "ArrowRight" ? 1 : -1;
      const cur = cards.findIndex(c => c.contains(document.activeElement));
      if (cur >= 0) {
        const t = cards[cur + dir];
        if (t) { e.preventDefault(); t.querySelector("button").focus(); }
      } else if (document.activeElement && document.activeElement.classList.contains("car-dot")) {
        e.preventDefault(); track.scrollBy({ left: dir * stepPx(), behavior: scrollBehavior() });
      }
    });
    projSection.hidden = false;
    document.querySelectorAll("[data-proj-link]").forEach(n => { n.hidden = false; });
    sync();
  }

  /* ---------- Paquete elegido: lo fija el botón de cada tarjeta de Precios y se muestra en el formulario ---------- */
  let paquete = "", expressOn = false, autoMsg = "";
  let resetExpress = () => { expressOn = false; };
  const paqueteDef = n => ((typeof PRECIOS !== "undefined" && PRECIOS.paquetes) || []).find(p => p.nombre === n);
  function paqueteTexto() {
    const d = paqueteDef(paquete);
    return paquete + (d && d.express && expressOn ? " + Entrega express" : "");
  }
  function setPaquete(nombre) {
    paquete = nombre || "";
    const n = $("c-pack-name"); if (n) n.textContent = paqueteTexto() || "A definir";
    /* Aura AI: el abono mensual es obligatorio, así que se avisa y el mantenimiento de Code no aplica */
    const esIA = !!(typeof PRECIOS !== "undefined" && PRECIOS.ia && (PRECIOS.ia.paquetes || []).some(p => p.nombre === paquete));
    const ab = $("c-abono-ia"), mantL = $("c-mant") && $("c-mant").closest("label");
    if (ab) { ab.hidden = !esIA; if (esIA) $("c-abono-ia-txt").textContent = "USD " + PRECIOS.ia.abono.usd + "/" + (PRECIOS.ia.abono.periodo || "mes"); }
    const d = paqueteDef(paquete), mantOb = !!(d && d.mantObligatorio), mn = $("c-mant-ob");
    if (mn) mn.hidden = !mantOb;
    if (mantL) {
      mantL.hidden = esIA || mantOb;
      if (esIA || mantOb) { $("c-mant").checked = mantOb; $("c-mant").dispatchEvent(new Event("change")); }
    }
    document.querySelectorAll(".plan[data-pkg]").forEach(c => {
      const on = !!paquete && c.dataset.pkg === paquete;
      c.classList.toggle("selected", on);
      if (on) c.setAttribute("aria-current", "true"); else c.removeAttribute("aria-current");
    });
  }

  /* Lleva a la tarjeta del formulario (no al comienzo de "Contacto"), para que se vea en pantalla también en celular */
  function irAlFormulario() {
    const f = $("c-form"), t = f && f.closest(".formcard");
    if (t) t.scrollIntoView({ behavior: reduceMotion() ? "auto" : "smooth", block: "start" });
    else { const c = $("contacto"); if (c) c.scrollIntoView(); }
  }
  const clicNormal = e => !(e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button);

  /* Modo "idea": se llega desde "¿Tenés un proyecto en mente?" -> Mensaje más alto, otro placeholder y el cursor ahí */
  const IDEA_PLACEHOLDER = "Contanos tu idea: qué hace tu negocio, qué necesitás y si tenés alguna referencia o fecha en mente.";
  const msgInicial = { ph: ($("c-msg") || {}).placeholder, rows: ($("c-msg") || {}).rows };
  function modoIdea(on) {
    const m = $("c-msg"); if (!m) return;
    m.placeholder = on ? IDEA_PLACEHOLDER : msgInicial.ph;
    m.rows = on ? 12 : msgInicial.rows;
  }
  document.querySelectorAll("[data-idea]").forEach(a => a.addEventListener("click", e => {
    if (clicNormal(e)) { e.preventDefault(); irAlFormulario(); }
    resetExpress(); setPaquete("");
    const m = $("c-msg"); if (!m) return;
    if (m.value === autoMsg) m.value = "";
    modoIdea(true);
    setTimeout(() => m.focus({ preventScroll: true }), reduceMotion() ? 50 : 650);
  }));

  /* ---------- Precios: se arma desde PRECIOS y, si hay cotización, suma el equivalente en pesos ---------- */
  (function () {
    if (PRECIOS && Array.isArray(PRECIOS.paquetes) && PRECIOS.paquetes.length) document.querySelectorAll("[data-precios-link]").forEach(n => { n.hidden = false; });
    const sec = $("precios");
    if (!sec || !PRECIOS || !Array.isArray(PRECIOS.paquetes) || !PRECIOS.paquetes.length) return;
    const usd = n => Number.isInteger(n) ? String(n) : n.toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const ars = n => "$" + (Math.round(n / 1000) * 1000).toLocaleString("es-AR");
    const arsSpan = (valor, extra) => { const s = el("span", "ars"); s.dataset.usd = String(valor); if (extra) s.dataset.extra = extra; s.hidden = true; return s; };
    const nCuotas = PRECIOS.cuotas > 1 ? PRECIOS.cuotas : 0;
    const cuotaUsd = t => Math.ceil(t / nCuotas);          /* cuotas en USD: números enteros */
    const precioDe = p => p.usd + (p.express && expressOn ? p.express.usd : 0);
    const refreshers = [];

    /* Pesos: se pintan cuando hay cotización y se repintan si cambia un precio */
    let fxVenta = 0;
    const paintArs = () => {
      if (!fxVenta) return;
      sec.querySelectorAll(".ars").forEach(s => { s.textContent = "≈ " + ars(+s.dataset.usd * fxVenta) + (s.dataset.extra || ""); s.hidden = false; });
    };
    /* Mensaje precargado: se actualiza solo mientras nadie lo haya editado */
    const prefill = p => {
      const msg = $("c-msg"); if (!msg) return;
      const t = "Hola, quiero consultar por " + paqueteTexto() + " (" + (p.desde ? "desde " : "") + "USD " + usd(precioDe(p)) + ")." + (iaNombres.includes(p.nombre) ? " Incluye el abono Aura AI de USD " + usd(IA.abono.usd) + "/mes." : "") + "\n";
      if (!msg.value.trim() || msg.value === autoMsg) { msg.value = t; autoMsg = t; }
    };
    resetExpress = () => { expressOn = false; document.querySelectorAll(".px-express-in").forEach(i => { i.checked = false; }); refreshers.forEach(r => r()); };

    /* La casilla de mantenimiento del formulario y el botón de Precios van sincronizados */
    function syncMant() {
      const c = $("c-mant"), t = $("px-mant-btn"); if (!c || !t) return;
      t.setAttribute("aria-pressed", c.checked ? "true" : "false");
      t.textContent = c.checked ? "✓ Agregado al pedido" : "Sumar al pedido";
      t.classList.toggle("ghost", !c.checked);
    }
    if ($("c-mant")) { $("c-mant").addEventListener("change", syncMant); if ($("c-form")) $("c-form").addEventListener("reset", () => setTimeout(syncMant, 0)); }

    const inc = $("px-incluye"); if (inc && PRECIOS.incluyeTodas) { inc.textContent = PRECIOS.incluyeTodas; inc.hidden = false; }
    if (PRECIOS.cartel) $("px-launch").append(el("i"), PRECIOS.cartel); else $("px-launch").hidden = true;

    const IA = PRECIOS.ia && Array.isArray(PRECIOS.ia.paquetes) && PRECIOS.ia.paquetes.length ? PRECIOS.ia : null;
    const iaNombres = IA ? IA.paquetes.map(p => p.nombre) : [];
    const armarPlanes = (lista, plans) => {
    plans.dataset.count = String(lista.length);
    lista.forEach(p => {
      const card = el("article", "plan reveal" + (p.destacado ? " featured" : ""));
      card.dataset.pkg = p.nombre;
      { const sel = el("span", "plan-sel", "✓ Seleccionado"); sel.setAttribute("aria-hidden", "true"); card.appendChild(sel); }
      if (p.destacado) card.appendChild(el("span", "plan-badge", "Recomendado"));
      card.appendChild(el("h3", "", p.nombre));
      if (p.descripcion) card.appendChild(el("p", "plan-desc", p.descripcion));
      const price = el("div", "plan-price");
      if (p.desde) price.appendChild(el("small", "", "Desde"));
      else if (lista.some(q => q.desde)) { const ph = el("small", "ph", "Desde"); ph.setAttribute("aria-hidden", "true"); price.appendChild(ph); }
      const priceB = el("b", "", "USD " + usd(p.usd));
      const priceArs = arsSpan(p.usd);
      price.append(priceB, priceArs);
      card.appendChild(price);
      let cuotaTxt = null, cuotaArs = null;
      if (nCuotas) {
        const c = el("p", "plan-cuotas");
        cuotaTxt = document.createTextNode(nCuotas + " cuotas " + (p.desde ? "desde " : "de ") + "USD " + usd(cuotaUsd(p.usd)) + " ");
        cuotaArs = arsSpan(cuotaUsd(p.usd));
        c.append(cuotaTxt, cuotaArs);
        card.appendChild(c);
      }
      const ul = el("ul");
      (p.incluye || []).forEach(t => ul.appendChild(el("li", "", t)));
      if (p.ejemplo) { const li = el("li", "ej"); const a = el("a", "", p.ejemplo.texto); a.href = p.ejemplo.enlace || "#proyectos"; li.appendChild(a); ul.appendChild(li); }
      card.appendChild(ul);

      /* Extra opcional (entrega express): suma al precio y cambia el plazo */
      let entregaB = null, inp = null;
      if (p.express) {
        const lab = el("label", "consent"); lab.htmlFor = "px-express-" + p.nombre.replace(/\W+/g, "");
        inp = el("input", "px-express-in"); inp.type = "checkbox"; inp.id = lab.htmlFor;
        lab.append(inp, el("span", "", p.express.etiqueta + " (+USD " + usd(p.express.usd) + ")"));
        card.appendChild(lab);
      }
      if (p.entrega) { const e = el("p", "plan-entrega", "Entrega estimada: "); entregaB = el("b", "", p.entrega); e.appendChild(entregaB); card.appendChild(e); }
      /* Abono mensual de la tarjeta: Aura AI = obligatorio; Webs y apps = mantenimiento (obligatorio solo con mantObligatorio) */
      { const esIAp = iaNombres.includes(p.nombre), cfg = esIAp ? (IA && IA.abono) : PRECIOS.mantenimiento;
        if (cfg && cfg.usd) {
          const obl = esIAp || !!p.mantObligatorio;
          const a = el("p", "plan-abono" + (obl ? " obl" : ""));
          a.append((esIAp ? "Abono Aura AI " : "Mantenimiento mensual ") , el("b", "ab-cond", obl ? "obligatorio" : "opcional"), ": USD " + usd(cfg.usd) + "/" + (cfg.periodo || "mes"));
          card.appendChild(a);
        } }
      const refresh = () => {
        const t = precioDe(p);
        priceB.textContent = "USD " + usd(t); priceArs.dataset.usd = String(t);
        if (cuotaTxt) { const cu = cuotaUsd(t); cuotaTxt.nodeValue = nCuotas + " cuotas " + (p.desde ? "desde " : "de ") + "USD " + usd(cu) + " "; cuotaArs.dataset.usd = String(cu); }
        if (entregaB) entregaB.textContent = p.express && expressOn ? p.express.entrega : p.entrega;
        paintArs();
      };
      refreshers.push(refresh);
      if (inp) inp.addEventListener("change", () => {
        expressOn = inp.checked;
        if (expressOn) setPaquete(p.nombre); else setPaquete(paquete);
        refreshers.forEach(r => r());
        if (paquete === p.nombre) prefill(p);
      });

      const btn = el("a", "btn" + (p.destacado ? "" : " ghost"), "Quiero empezar");
      btn.href = "#contacto";
      btn.setAttribute("aria-label", "Quiero empezar: " + p.nombre);
      btn.addEventListener("click", e => {
        modoIdea(false);
        if (expressOn && !p.express) resetExpress();
        setPaquete(p.nombre);
        prefill(p);
        if (!clicNormal(e)) return;                            /* abrir en otra pestaña: comportamiento normal */
        e.preventDefault();
        irAlFormulario();
        if (reduceMotion()) return;                            /* sin animaciones: solo queda marcada */
        card.classList.remove("flash"); void card.offsetWidth; card.classList.add("flash");
        setTimeout(() => card.classList.remove("flash"), 400);
      });
      card.appendChild(btn);
      plans.appendChild(card);
    });
    };
    armarPlanes(PRECIOS.paquetes, $("px-plans"));

    /* Grupo Aura AI: paquetes + abono obligatorio + nota de costos de terceros */
    const gIA = $("px-ia");
    if (gIA && IA) {
      armarPlanes(IA.paquetes, $("px-plans-ia"));
      const ab = IA.abono;
      if (ab && ab.usd) {
        const card = el("div", "maint maint-req reveal");
        const txt = el("div", "maint-txt");
        txt.append(el("span", "plan-opt", "Obligatorio en todos los paquetes de Aura AI"), el("h3", "", ab.nombre));
        if (ab.descripcion) txt.appendChild(el("p", "", ab.descripcion));
        const price = el("div", "plan-price");
        price.appendChild(el("b", "", "USD " + usd(ab.usd) + (ab.periodo ? "/" + ab.periodo : "")));
        price.appendChild(arsSpan(ab.usd, ab.periodo ? "/" + ab.periodo : ""));
        card.append(txt, price);
        $("px-abono-ia").appendChild(card);
      }
      if (IA.nota) { const n = $("px-ia-note"); n.textContent = IA.nota; n.hidden = false; }
      gIA.hidden = false;
    }

    const m = PRECIOS.mantenimiento, box = $("px-maint");
    if (m && m.usd) {
      const card = el("div", "maint reveal");
      const txt = el("div", "maint-txt");
      txt.append(el("h3", "", m.nombre));
      if (m.descripcion) txt.appendChild(el("p", "", m.descripcion));
      const price = el("div", "plan-price");
      const mTxt = "USD " + usd(m.usd) + (m.periodo ? "/" + m.periodo : "");
      price.appendChild(el("b", "", mTxt));
      { const mt = $("c-mant-txt"); if (mt) mt.textContent = mTxt; }
      price.appendChild(arsSpan(m.usd));
      const tog = el("button", "btn ghost sm", "Sumar al pedido");
      tog.type = "button"; tog.id = "px-mant-btn"; tog.setAttribute("aria-pressed", "false");
      tog.addEventListener("click", () => { const c = $("c-mant"); if (c) { c.checked = !c.checked; syncMant(); } });
      price.appendChild(tog);
      card.append(txt, price);
      box.appendChild(card);
    } else box.hidden = true;

    sec.hidden = false;

    /* Pestañas "Webs y apps" / "Automatización con IA" (patrón WAI-ARIA: flechas, Inicio y Fin; activación automática) */
    const tabsBox = $("px-tabs");
    const tabs = [$("tab-code"), $("tab-ia")].filter(Boolean);
    const mostrarTab = (id, enfocar) => {
      tabs.forEach(t => {
        const on = t.id === id, pn = $(t.getAttribute("aria-controls"));
        t.setAttribute("aria-selected", on ? "true" : "false"); t.tabIndex = on ? 0 : -1;
        if (pn) { pn.hidden = !on; if (on) pn.querySelectorAll(".reveal").forEach(n => n.classList.add("in")); }
      });
      if (enfocar && $(id)) $(id).focus();
    };
    if (tabsBox && IA && tabs.length === 2) {
      tabsBox.hidden = false;
      tabs.forEach((t, i) => {
        t.addEventListener("click", () => mostrarTab(t.id));
        t.addEventListener("keydown", e => {
          const k = e.key; let j = -1;
          if (k === "ArrowRight") j = (i + 1) % tabs.length; else if (k === "ArrowLeft") j = (i - 1 + tabs.length) % tabs.length;
          else if (k === "Home") j = 0; else if (k === "End") j = tabs.length - 1;
          if (j < 0) return;
          e.preventDefault(); mostrarTab(tabs[j].id, true);
        });
      });
      const cambiar = $("c-pack-change");
      if (cambiar) cambiar.addEventListener("click", () => mostrarTab(iaNombres.includes(paquete) || paquete === "Automatización con IA" ? "tab-ia" : "tab-code"));
    } else if (tabsBox) { tabsBox.hidden = true; if ($("panel-ia")) $("panel-ia").hidden = true; }

    /* Cotización del dólar: si falla o tarda más de 5 s, quedan solo los precios en USD */
    const TIPOS = { oficial: "oficial", blue: "blue", bolsa: "bolsa (MEP)" };
    const tipo = TIPOS[PRECIOS.tipoDolar] ? PRECIOS.tipoDolar : "oficial";
    if (typeof fetch !== "function") return;
    const ctl = typeof AbortController === "function" ? new AbortController() : null;
    const timer = setTimeout(() => { if (ctl) ctl.abort(); }, 5000);
    fetch("https://dolarapi.com/v1/dolares/" + tipo, ctl ? { signal: ctl.signal, headers: { Accept: "application/json" } } : undefined)
      .then(r => { if (!r.ok) throw new Error("http " + r.status); return r.json(); })
      .then(j => {
        const venta = +j.venta;
        if (!(venta > 0)) throw new Error("sin venta");
        fxVenta = venta;
        if (PRECIOS.mantenimiento && $("c-mant-txt")) $("c-mant-txt").textContent = "USD " + usd(PRECIOS.mantenimiento.usd) + (PRECIOS.mantenimiento.periodo ? "/" + PRECIOS.mantenimiento.periodo : "") + " ≈ " + ars(PRECIOS.mantenimiento.usd * venta);
        paintArs();
        let d = new Date(j.fechaActualizacion);
        if (isNaN(d)) d = new Date();
        let fecha;
        try { fecha = d.toLocaleDateString("es-AR", { timeZone: "America/Argentina/Buenos_Aires", day: "2-digit", month: "2-digit", year: "numeric" }); } catch (e) { fecha = d.toLocaleDateString("es-AR"); }
        $("px-fx").textContent = "Precio en pesos al dólar " + TIPOS[tipo] + " del día (cotización del " + fecha + ").";
        $("px-fx").hidden = false;
      })
      .catch(() => { /* sin cotización: solo USD */ })
      .finally(() => clearTimeout(timer));
  })();

  /* ---------- Números de impacto (se oculta si no hay valores reales) ---------- */
  const isDone = v => v && !/\[completar\]/i.test(v);
  const statsOk = Array.isArray(STATS) ? STATS.filter(s => isDone(s.valor)) : [];
  if ($("numeros") && statsOk.length) {
    const ul = $("stats-list");
    statsOk.forEach(s => { const li = el("li", "reveal"); li.appendChild(el("b", "", s.valor)); li.appendChild(el("span", "", s.etiqueta || "")); ul.appendChild(li); });
    $("numeros").hidden = false;
  }

  /* ---------- Clientes (se oculta si CLIENTES está vacío) ---------- */
  if ($("clientes") && Array.isArray(CLIENTES) && CLIENTES.length) {
    const ul = $("clients-list");
    const make = (c, clone) => {
      const li = el("li");
      const img = el("img"); img.src = c.logo; img.alt = clone ? "" : (c.nombre ? "Logo de " + c.nombre : ""); if (clone) img.setAttribute("aria-hidden", "true"); img.width = 72; img.height = 72; img.decoding = "async";
      if (safeUrl(c.link)) { const a = el("a"); a.href = c.link; a.target = "_blank"; a.rel = "noopener noreferrer"; if (clone) a.tabIndex = -1; a.appendChild(img); li.appendChild(a); }
      else li.appendChild(img);
      if (clone) { li.setAttribute("aria-hidden", "true"); li.dataset.clone = "1"; }
      return li;
    };
    const base = CLIENTES.filter(c => c.logo);
    base.forEach(c => ul.appendChild(make(c, false)));
    if (ul.children.length) {
      $("clientes").hidden = false;
      /* Cinta infinita: se repite la lista hasta cubrir el ancho y se duplica el bloque para que el loop no deje huecos */
      const unit = 72 + 56, vw = Math.max(window.innerWidth, ul.parentNode.clientWidth, 1200);
      const k = Math.max(1, Math.ceil(vw / (base.length * unit)));
      const total = base.length * k * 2;
      for (let i = base.length; i < total; i++) ul.appendChild(make(base[i % base.length], true));
      ul.style.setProperty("--dur", Math.round(base.length * k * unit / 45) + "s");
    }
  }

  /* ---------- Menú hamburguesa ---------- */
  const burger = $("burger"), menu = $("menu");
  if (burger && menu) {
    const setMenu = open => {
      menu.classList.toggle("open", open);
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    };
    burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
    menu.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && menu.classList.contains("open")) { setMenu(false); burger.focus(); } });
    matchMedia("(min-width: 901px)").addEventListener("change", e => { if (e.matches) setMenu(false); });
  }

  /* ---------- Aparición suave al hacer scroll ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length) {
    if (!("IntersectionObserver" in window) || reduceMotion()) revealEls.forEach(n => n.classList.add("in"));
    else {
      const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: .12, rootMargin: "0px 0px -40px 0px" });
      revealEls.forEach(n => io.observe(n));
    }
  }



  /* ---------- Servicios activos (ver SERVICIOS_ACTIVOS arriba) ---------- */
  document.querySelectorAll("[data-servicio]").forEach(n => { if (SERVICIOS_ACTIVOS[n.dataset.servicio] !== true) n.hidden = true; });

  /* "Consultar por automatización": deja el formulario con "Paquete elegido: Automatización con IA" y el mensaje listo para completar */
  document.querySelectorAll("[data-ai]").forEach(a => a.addEventListener("click", e => {
    if (clicNormal(e)) { e.preventDefault(); irAlFormulario(); }
    resetExpress(); setPaquete("Automatización con IA");
    const m = $("c-msg"); if (!m) return;
    if (m.value === autoMsg) m.value = "";
    modoIdea(true);
    m.placeholder = "Contanos qué tarea repetitiva querés automatizar (consultas por WhatsApp, turnos, reportes, carga de datos…) y qué herramientas usás hoy.";
    setTimeout(() => m.focus({ preventScroll: true }), reduceMotion() ? 50 : 650);
  }));

  /* ---------- Formulario de contacto ---------- */
  if ($("c-form")) {
    const LOCK_MS = 30000, LOCK_KEY = "aura_last_send";
    const form = $("c-form"), btn = $("c-submit"), note = $("c-note");
    $("c-addr").textContent = STUDIO_EMAIL;
    let lastBody = "", lockTimer = 0;

    function showFallback(subject, body) {
      lastBody = body;
      $("c-mailto").href = "mailto:" + STUDIO_EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      $("c-fallback").hidden = false;
    }
    $("c-copy").addEventListener("click", () => {
      const b = $("c-copy");
      navigator.clipboard.writeText(STUDIO_EMAIL + "\n\n" + lastBody).then(() => { b.textContent = "Copiado"; setTimeout(() => b.textContent = "Copiar mensaje", 1600); })
        .catch(() => { $("c-msg").select(); b.textContent = "Seleccionado en el formulario"; });
    });

    /* Bloqueo de reenvío: 30 s después de un envío exitoso (sobrevive a recargas) */
    let memLast = 0;
    const lastSent = () => +store.get(LOCK_KEY) || memLast;
    function lockLeft() { return Math.max(0, LOCK_MS - (Date.now() - lastSent())); }
    function tickLock() {
      clearTimeout(lockTimer);
      const left = lockLeft();
      if (left > 0) {
        btn.disabled = true;
        btn.textContent = "Podés reenviar en " + Math.ceil(left / 1000) + " s";
        lockTimer = setTimeout(tickLock, 500);
      } else { btn.disabled = false; btn.textContent = "Enviar consulta"; }
    }
    function startLock() { memLast = Date.now(); store.set(LOCK_KEY, String(memLast)); tickLock(); }
    tickLock();

    /* Validación */
    const rules = [
      { id: "c-name", err: "e-name", check: v => !v ? "Escribí tu nombre." : v.length < 2 ? "Tu nombre es muy corto." : "" },
      { id: "c-mail", err: "e-mail", check: v => !v ? "Escribí tu email." : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "Revisá tu email: tiene que verse como nombre@dominio.com." : "" },
      { id: "c-msg", err: "e-msg", check: v => !v ? "Contanos en qué te podemos ayudar." : v.length < 10 ? "Contanos un poco más (mínimo 10 caracteres)." : "" }
    ];
    function setErr(id, errId, msg) {
      $(errId).textContent = msg;
      if (msg) $(id).setAttribute("aria-invalid", "true"); else $(id).removeAttribute("aria-invalid");
    }
    rules.forEach(r => $(r.id).addEventListener("input", () => { if ($(r.err).textContent) setErr(r.id, r.err, r.check($(r.id).value.trim())); }));
    $("c-priv").addEventListener("change", () => { if ($("c-priv").checked) setErr("c-priv", "e-priv", ""); });
    const waMsg = v => { if (!v) return ""; const d = v.replace(/\D/g, "").length; return d < 8 || d > 15 || /[^\d\s()+.-]/.test(v) ? "Revisá tu WhatsApp: solo números, con código de área (ej.: 11 2345 6789)." : ""; };
    $("c-wa").addEventListener("input", () => { if ($("e-wa").textContent) setErr("c-wa", "e-wa", waMsg($("c-wa").value.trim())); });
    function validate() {
      let first = null;
      rules.forEach(r => { const m = r.check($(r.id).value.trim()); setErr(r.id, r.err, m); if (m && !first) first = $(r.id); });
      { const m = waMsg($("c-wa").value.trim()); setErr("c-wa", "e-wa", m); if (m && !first) first = $("c-wa"); }
      if (!$("c-priv").checked) { setErr("c-priv", "e-priv", "Tenés que aceptar la Política de Privacidad para enviar tu consulta."); if (!first) first = $("c-priv"); }
      else setErr("c-priv", "e-priv", "");
      if (first) first.focus();
      return !first;
    }

    form.addEventListener("submit", async e => {
      e.preventDefault();
      if (lockLeft() > 0) { tickLock(); return; }
      note.hidden = true; $("c-fallback").hidden = true;
      if (!validate()) return;
      const name = $("c-name").value.trim(), mail = $("c-mail").value.trim(), msg = $("c-msg").value.trim();
      const needs = [paqueteTexto() || "A definir"];
      const subject = "Nueva consulta web: " + name + (needs.length ? " (" + needs.join(", ") + ")" : "");
      const wapp = $("c-wa").value.trim(), mant = $("c-mant").checked;
      const mantTxt = mant ? (!$("c-mant-ob").hidden ? "Sí, obligatorio (" : "Sí (") + ($("c-mant-txt").textContent || "").trim() + ")" : "No";
      const esIA = !$("c-abono-ia").hidden, abonoTxt = esIA ? "Sí, obligatorio (" + $("c-abono-ia-txt").textContent + ")" : "";
      const body = "Nombre: " + name + "\nEmail: " + mail + (wapp ? "\nWhatsApp: " + wapp : "") + "\nPaquete elegido: " + needs[0] + (esIA ? "\nAbono Aura AI: " + abonoTxt : "\nMantenimiento mensual: " + mantTxt) + "\n\n" + msg;
      note.hidden = false;
      /* Honeypot tildado = bot: simulamos éxito sin enviar nada */
      if ($("c-botcheck").checked) { note.style.color = "var(--ok)"; note.textContent = "Listo. Recibimos tu consulta."; startLock(); return; }
      if (WEB3FORMS_KEY) {
        btn.disabled = true; btn.textContent = "Enviando…";
        let sent = false;
        try {
          const r = await fetch("https://api.web3forms.com/submit", {
            method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ access_key: WEB3FORMS_KEY, subject, from_name: "Web Aura Digital", replyto: mail, name, email: mail, servicios: needs.join(", "), whatsapp: wapp || "No informado", mantenimiento_mensual: esIA ? "No aplica (Aura AI)" : mantTxt, ...(esIA ? { abono_aura_ai: abonoTxt } : {}), message: body, botcheck: $("c-botcheck").checked })
          });
          const j = await r.json();
          if (!j.success) throw new Error(j.message);
          sent = true;
          note.style.color = "var(--ok)";
          note.textContent = "Listo, " + name + ". Recibimos tu consulta y te respondemos a " + mail + " en menos de 24 horas hábiles.";
          form.reset(); resetExpress(); setPaquete(""); modoIdea(false);
        } catch (err) {
          note.style.color = "var(--warn)"; note.textContent = "No pudimos enviar el formulario desde acá.";
        }
        if (sent) startLock(); else { btn.disabled = false; btn.textContent = "Enviar consulta"; showFallback(subject, body); }
        return;
      }
      note.style.color = "var(--muted)"; note.textContent = "Último paso, " + name + ":";
      showFallback(subject, body);
    });
  }
})();
