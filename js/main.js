"use strict";

const mensajes = {
  general:
    "¡Hola, Hilo y Barro! Me gustó una pieza de su página. ¿Me podrían confirmar su precio y disponibilidad?",
  mayoreo: "¡Hola, Hilo y Barro! Me interesa cotizar un pedido al mayoreo",
  ubicacion:
    "¡Hola, Hilo y Barro! ¿Me podrían indicar cómo llegar a su tienda en Multiplaza Aragón?",
  privacidad:
    "¡Hola, Hilo y Barro! Quisiera hacer una consulta sobre mis datos o mi reseña.",
};

let avisoTimer;
function configurarEnlace(enlace, url, aviso) {
  if (url) {
    enlace.href = url;
    enlace.target = "_blank";
    enlace.rel = "noopener noreferrer";
    return;
  }

  enlace.setAttribute("role", "button");
  enlace.tabIndex = 0;
  enlace.addEventListener("click", () => {
    const dialogo = enlace.closest("dialog");
    let status = document.querySelector("#contact-notice");
    if (dialogo) {
      status =
        dialogo.querySelector("[role=status]") || document.createElement("p");
      status.setAttribute("role", "status");
      if (!status.parentNode) dialogo.append(status);
    }
    status.textContent = aviso;
    clearTimeout(avisoTimer);
    avisoTimer = setTimeout(() => {
      status.textContent = "";
    }, 5000);
  });
  enlace.addEventListener("keydown", (evento) => {
    if (evento.key === "Enter" || evento.key === " ") {
      evento.preventDefault();
      enlace.click();
    }
  });
}

function configurarWhatsApp(enlace, mensaje) {
  const numero = sitio.whatsapp.trim();
  const url = /^[1-9][0-9]{7,14}$/.test(numero)
    ? "https://wa.me/" + numero + "?text=" + encodeURIComponent(mensaje)
    : "";
  configurarEnlace(
    enlace,
    url,
    "El número de WhatsApp todavía está por configurarse.",
  );
}

document
  .querySelectorAll("[data-wa]")
  .forEach((enlace) => configurarWhatsApp(enlace, mensajes[enlace.dataset.wa]));
document.querySelectorAll("[data-social]").forEach((enlace) => {
  const red = enlace.dataset.social;
  const url = sitio[red];
  configurarEnlace(
    enlace,
    /^https:\/\//.test(url) ? url : "",
    "El enlace a " +
      enlace.getAttribute("aria-label") +
      " todavía está por configurarse.",
  );
});

function colocarImagen(contenedor, src, alt, lazy = true) {
  if (!src) return;
  const imagen = new Image();
  imagen.alt = alt;
  imagen.decoding = "async";
  if (lazy) imagen.loading = "lazy";
  imagen.addEventListener(
    "load",
    () => {
      contenedor.classList.add("has-photo");
      if (alt) contenedor.removeAttribute("aria-hidden");
      contenedor.querySelector(".media-flower")?.remove();
    },
    { once: true },
  );
  imagen.addEventListener("error", () => imagen.remove(), { once: true });
  imagen.src = src;
  contenedor.append(imagen);
}

document.querySelectorAll("[data-logo]").forEach((marca) => {
  const original = marca.textContent;
  marca.textContent = "";
  const reemplazo = document.createElement("span");
  reemplazo.className = "brand-fallback";
  reemplazo.textContent = original;
  marca.append(reemplazo);
  colocarImagen(marca, sitio.logo.src, sitio.logo.alt, false);
});
colocarImagen(
  document.querySelector("[data-hero]"),
  sitio.hero.src,
  sitio.hero.alt,
  false,
);

const menu = document.querySelector(".menu-toggle");
const enlacesMenu = document.querySelector("#nav-links");
function abrirMenu(abierto) {
  menu.setAttribute("aria-expanded", String(abierto));
  menu.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
  enlacesMenu.classList.toggle("is-open", abierto);
}
menu.addEventListener("click", () =>
  abrirMenu(menu.getAttribute("aria-expanded") !== "true"),
);
enlacesMenu
  .querySelectorAll("a[href^='#']")
  .forEach((enlace) =>
    enlace.addEventListener("click", () => abrirMenu(false)),
  );
document.addEventListener("keydown", (evento) => {
  if (
    evento.key === "Escape" &&
    menu.getAttribute("aria-expanded") === "true"
  ) {
    abrirMenu(false);
    menu.focus();
  }
});

const origenDialogo = document.querySelector("#origin-dialog");
const privacidadDialogo = document.querySelector("#privacy-dialog");
document
  .querySelectorAll(".privacy-trigger")
  .forEach((boton) =>
    boton.addEventListener("click", () => privacidadDialogo.showModal()),
  );

const filtros = document.querySelector("#filters");
const listaProductos = document.querySelector("#products");
const plantilla = document.querySelector("#product-template");
const nombreCategoria = Object.fromEntries(categorias);

for (const [id, nombre] of categorias) {
  const boton = document.createElement("button");
  boton.type = "button";
  boton.className = "filter";
  boton.textContent = nombre;
  boton.dataset.categoria = id;
  boton.setAttribute("aria-pressed", String(id === "todas"));
  boton.addEventListener("click", () => filtrar(id));
  filtros.append(boton);
}

for (const producto of productos) {
  const tarjeta = plantilla.content.cloneNode(true);
  const articulo = tarjeta.querySelector("article");
  articulo.id = producto.id;
  articulo.dataset.tone = producto.tono;
  articulo.dataset.categoria = producto.categoria;
  articulo.tabIndex = -1;
  tarjeta.querySelector("h3").textContent = producto.nombre;
  tarjeta.querySelector(".product-category").textContent =
    nombreCategoria[producto.categoria];
  colocarImagen(
    tarjeta.querySelector(".product-media"),
    producto.imagen ? "assets/img/catalogo/" + producto.imagen : "",
    producto.nombre,
  );
  tarjeta.querySelector(".origin").addEventListener("click", () => {
    document.querySelector("#origin-product").textContent = producto.nombre;
    document.querySelector("#origin-text").textContent =
      producto.origen ||
      "La información sobre la comunidad de origen está por agregarse.";
    origenDialogo.showModal();
  });
  configurarWhatsApp(
    tarjeta.querySelector(".product-wa"),
    "¡Hola, Hilo y Barro! Vi «" +
      producto.nombre +
      "» en su catálogo. ¿Me podrían confirmar el precio y la disponibilidad?",
  );
  listaProductos.append(tarjeta);
}

function filtrar(categoria) {
  filtros.querySelectorAll("button").forEach((boton) => {
    boton.setAttribute(
      "aria-pressed",
      String(boton.dataset.categoria === categoria),
    );
  });
  let total = 0;
  listaProductos.querySelectorAll("article").forEach((articulo) => {
    const visible =
      categoria === "todas" || articulo.dataset.categoria === categoria;
    articulo.parentElement.hidden = !visible;
    if (visible) total++;
  });
  document.querySelector("#catalog-status").textContent =
    total + (total === 1 ? " pieza visible" : " piezas visibles");
}

let indiceDestacado = 0;
const slide = document.querySelector("#featured-slide");
function mostrarDestacado(indice) {
  indiceDestacado = (indice + destacados.length) % destacados.length;
  const destacado = destacados[indiceDestacado];
  const media = document.createElement("div");
  media.className = "media-slot feature-media";
  media.setAttribute("aria-hidden", "true");
  const adorno = document.createElement("span");
  adorno.className = "media-flower";
  adorno.textContent = "✦";
  media.append(adorno);
  colocarImagen(
    media,
    destacado.imagen ? "assets/img/destacados/" + destacado.imagen : "",
    destacado.titulo,
  );

  const texto = document.createElement("div");
  texto.className = "feature-body";
  const titulo = document.createElement("h3");
  titulo.textContent = destacado.titulo;
  const descripcion = document.createElement("p");
  descripcion.textContent = destacado.texto;
  const enlace = document.createElement("a");
  enlace.className = "action action-teal";
  enlace.href = destacado.producto
    ? "#" + destacado.producto
    : destacado.enlace;
  enlace.textContent = destacado.cta || "Ver pieza";
  if (destacado.producto) {
    enlace.addEventListener("click", () => {
      filtrar("todas");
      document
        .getElementById(destacado.producto)
        ?.focus({ preventScroll: true });
    });
  }
  texto.append(titulo, descripcion, enlace);
  slide.replaceChildren(media, texto);
  document.querySelector("#slide-position").textContent =
    indiceDestacado + 1 + " de " + destacados.length;
}
mostrarDestacado(0);
document
  .querySelector("#prev-slide")
  .addEventListener("click", () => mostrarDestacado(indiceDestacado - 1));
document
  .querySelector("#next-slide")
  .addEventListener("click", () => mostrarDestacado(indiceDestacado + 1));

const formulario = document.querySelector("#review-form");
const estadoFormulario = document.querySelector("#form-status");
const enviarResena = formulario.querySelector("button[type=submit]");
const autorizacion = formulario.querySelector("#publish");
const avisoAutorizacion = "Debes aceptar la autorización de publicación antes de enviar tu reseña.";
let ultimoEnvio;

function mostrarEstado(mensaje, error = false) {
  estadoFormulario.textContent = mensaje;
  estadoFormulario.dataset.error = String(error);
}

// El navegador impide el envío si falta la autorización (required).
autorizacion.addEventListener("invalid", () => {
  autorizacion.setCustomValidity(avisoAutorizacion);
  mostrarEstado(avisoAutorizacion, true);
});

autorizacion.addEventListener("change", () => {
  autorizacion.setCustomValidity("");
  if (autorizacion.checked && estadoFormulario.textContent === avisoAutorizacion) {
    mostrarEstado("");
  }
});

const listaResenas = document.querySelector("#public-reviews");
const ejemplosResenas = document.querySelector("#sample-reviews");
const etiquetaEjemplos = document.querySelector("#sample-reviews-label");
const estadoResenas = document.querySelector("#reviews-status");
let consultaResenas = 0;

function crearResena(resena) {
  const tarjeta = document.createElement("blockquote");
  const estrellas = document.createElement("span");
  const calificacion = Number(resena.calificacion);
  estrellas.className = "stars";
  estrellas.setAttribute("aria-label", `${calificacion} de 5 estrellas`);
  estrellas.textContent = "★".repeat(calificacion) + "☆".repeat(5 - calificacion);
  const comentario = document.createElement("p");
  comentario.textContent = resena.comentario;
  const autor = document.createElement("strong");
  autor.textContent = resena.nombre;
  tarjeta.append(estrellas, comentario, autor);
  return tarjeta;
}

async function cargarResenas() {
  const consulta = ++consultaResenas;
  const endpoint = sitio.resenasEndpoint.trim();
  if (!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(endpoint)) {
    estadoResenas.textContent = "Las reseñas todavía están por configurarse.";
    return false;
  }
  estadoResenas.textContent = "Cargando reseñas…";
  try {
    const url = new URL(endpoint);
    url.searchParams.set("t", String(Date.now()));
    const respuesta = await fetch(url, {
      credentials: "omit", cache: "no-store", signal: AbortSignal.timeout(20000),
    });
    if (!respuesta.ok) throw new Error("Error HTTP");
    const resultado = await respuesta.json();
    if (!resultado.ok || !Array.isArray(resultado.resenas)) throw new Error("Respuesta inválida");
    if (consulta !== consultaResenas) return false;
    const resenas = resultado.resenas.filter(resena =>
      resena && typeof resena.nombre === "string" && typeof resena.comentario === "string" &&
      Number.isInteger(resena.calificacion) && resena.calificacion >= 1 && resena.calificacion <= 5
    );
    listaResenas.replaceChildren(...resenas.map(crearResena));
    listaResenas.hidden = resenas.length === 0;
    ejemplosResenas.hidden = etiquetaEjemplos.hidden = resenas.length > 0;
    estadoResenas.textContent = resenas.length ? "Reseñas de clientes" : "Todavía no hay reseñas publicadas.";
    return true;
  } catch {
    if (consulta === consultaResenas) estadoResenas.textContent = "No pudimos actualizar las reseñas. Intenta recargar la página.";
    return false;
  }
}

cargarResenas();

formulario.addEventListener("submit", async (evento) => {
  evento.preventDefault();
  if (enviarResena.disabled) return;
  if (!autorizacion.checked) {
    mostrarEstado(avisoAutorizacion, true);
    autorizacion.focus();
    return;
  }
  const endpoint = sitio.resenasEndpoint.trim();
  if (
    !/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(endpoint)
  ) {
    mostrarEstado(
      "El formulario de reseñas todavía está por configurarse.",
      true,
    );
    return;
  }

  const datos = new URLSearchParams(new FormData(formulario));
  for (const campo of ["nombre", "comentario"])
    datos.set(campo, datos.get(campo).trim());
  if (!datos.get("nombre") || !datos.get("comentario")) {
    mostrarEstado("Escribe tu nombre o alias y el texto de tu reseña.", true);
    return;
  }
  const contenido = datos.toString();
  if (ultimoEnvio?.contenido !== contenido) {
    ultimoEnvio = { contenido, id: crypto.randomUUID() };
  }
  datos.set("solicitud", ultimoEnvio.id);
  enviarResena.disabled = true;
  mostrarEstado("Enviando reseña…");
  try {
    const respuesta = await fetch(endpoint, {
      method: "POST",
      body: datos,
      credentials: "omit",
      signal: AbortSignal.timeout(20000),
    });
    if (!respuesta.ok) throw new Error("Respuesta HTTP inesperada");
    const resultado = await respuesta.json();
    if (resultado.ok) {
      formulario.reset();
      ultimoEnvio = undefined;
      if (resultado.publicada === true) {
        mostrarEstado("Gracias. Tu reseña se guardó. Actualizando reseñas…");
        const actualizadas = await cargarResenas();
        mostrarEstado(actualizadas
          ? "¡Gracias! Tu reseña ya está publicada."
          : "Tu reseña se guardó y se publicó, pero no pudimos actualizar la lista. Recarga la página.");
      } else {
        mostrarEstado("Gracias. Guardamos tu reseña. Su publicación aún no está confirmada.");
      }
    } else {
      mostrarEstado(resultado.mensaje || "No se pudo guardar la reseña.", true);
    }
  } catch {
    mostrarEstado(
      "No pudimos confirmar el envío. Puedes volver a intentarlo sin editar la reseña.",
      true,
    );
  } finally {
    enviarResena.disabled = false;
  }
});
