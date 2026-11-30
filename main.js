/* ---------------------------------------------------------
   CARTA  (los platos y precios son de EJEMPLO: cámbialos aquí)
   --------------------------------------------------------- */
const CARTA = {
  "Entradas": [
    { nombre: "Ceviche de pescado", desc: "Pescado en cubos, limón, cebolla morada y cilantro.", precio: 28000 },
    { nombre: "Patacones con camarón", desc: "Plátano verde crocante con camarones al ajillo.", precio: 26000 },
    { nombre: "Empanadas de pescado", desc: "Tres empanadas con ají de la casa.", precio: 18000 },
    { nombre: "Sopa de pescado", desc: "Caldo de pescado con yuca y plátano.", precio: 22000 }
  ],
  "Platos fuertes": [
    { nombre: "Mojarra frita", desc: "Con arroz de coco, patacón y ensalada.", precio: 42000 },
    { nombre: "Filete a la plancha", desc: "Pescado del día con papa criolla y verduras salteadas.", precio: 39000 },
    { nombre: "Arroz marinero", desc: "Arroz con pescado, camarones y calamares.", precio: 46000 },
    { nombre: "Cazuela de mariscos", desc: "Mariscos en salsa de coco, para compartir.", precio: 58000 }
  ],
  "Postres": [
    { nombre: "Flan de coco", desc: "Con caramelo casero.", precio: 14000 },
    { nombre: "Mousse de maracuyá", desc: "Suave y ácido, servido frío.", precio: 14000 }
  ],
  "Bebidas": [
    { nombre: "Limonada de coco", desc: "Cremosa y bien fría.", precio: 12000 },
    { nombre: "Jugo de lulo", desc: "En agua o en leche.", precio: 9000 },
    { nombre: "Cerveza artesanal", desc: "Pregunta por las opciones disponibles.", precio: 14000 },
    { nombre: "Gaseosa", desc: "Botella individual.", precio: 6000 }
  ]
};

const pesos = (n) =>
  n.toLocaleString("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });

const contCategorias = document.getElementById("categorias");
const lista = document.getElementById("lista-carta");

function mostrarCategoria(categoria) {
  lista.replaceChildren();

  CARTA[categoria].forEach((p) => {
    const li = document.createElement("li");
    li.className = "plato";

    const linea = document.createElement("div");
    linea.className = "plato-linea";

    const titulo = document.createElement("h3");
    titulo.textContent = p.nombre;

    const puntos = document.createElement("span");
    puntos.className = "puntos";

    const precio = document.createElement("span");
    precio.className = "precio";
    precio.textContent = pesos(p.precio);

    linea.append(titulo, puntos, precio);

    const desc = document.createElement("p");
    desc.textContent = p.desc;

    li.append(linea, desc);
    lista.appendChild(li);
  });

  contCategorias.querySelectorAll("button").forEach((b) => {
    b.setAttribute("aria-pressed", String(b.dataset.cat === categoria));
  });
}

Object.keys(CARTA).forEach((categoria) => {
  const boton = document.createElement("button");
  boton.type = "button";
  boton.dataset.cat = categoria;
  boton.textContent = categoria;
  boton.addEventListener("click", () => mostrarCategoria(categoria));
  contCategorias.appendChild(boton);
});

mostrarCategoria(Object.keys(CARTA)[0]);

/* ---------------------------------------------------------
   MENÚ EN CELULAR
   --------------------------------------------------------- */
const toggle = document.querySelector(".nav-toggle");
const menu = document.getElementById("menu");

function cerrarMenu() {
  menu.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-label", "Abrir menú");
}

toggle.addEventListener("click", () => {
  const abierto = menu.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(abierto));
  toggle.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
});

menu.addEventListener("click", (e) => {
  if (e.target.closest("a")) cerrarMenu();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") cerrarMenu();
});

/* ---------------------------------------------------------
   RESALTAR EN EL MENÚ LA SECCIÓN QUE ESTÁS VIENDO
   --------------------------------------------------------- */
const enlaces = [...menu.querySelectorAll('a[href^="#"]')];
const secciones = enlaces
  .map((a) => document.querySelector(a.getAttribute("href")))
  .filter(Boolean);

const observador = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((en) => {
      if (en.isIntersecting) {
        enlaces.forEach((a) =>
          a.classList.toggle("activo", a.getAttribute("href") === "#" + en.target.id)
        );
      }
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
secciones.forEach((s) => observador.observe(s));

/* Año del pie de página */
document.getElementById("anio").textContent = new Date().getFullYear();
