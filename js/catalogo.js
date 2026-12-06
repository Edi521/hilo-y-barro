const categorias = [
  ["todas", "Todas"],
  ["blusas", "Blusas"],
  ["huipiles", "Huipiles"],
  ["rebozos", "Rebozos"],
  ["bolsas", "Bolsas"],
  ["hogar", "Hogar"],
];

// Completa origen con la comunidad y el nombre de la persona o taller, si se conoce.
const productos = [
  {
    id: "blusa-bordada",
    categoria: "blusas",
    nombre: "Blusa bordada",
    imagen: "blusa-bordada.png",
    origen: "",
    tono: "clay",
  },
  {
    id: "huipil",
    categoria: "huipiles",
    nombre: "Huipil tradicional",
    imagen: "huipil.png",
    origen: "",
    tono: "teal",
  },
  {
    id: "rebozo",
    categoria: "rebozos",
    nombre: "Rebozo tejido",
    imagen: "rebozo.png",
    origen: "",
    tono: "gold",
  },
  {
    id: "bolsa-tejida",
    categoria: "bolsas",
    nombre: "Bolsa tejida",
    imagen: "bolsa-bordada.png",
    origen: "",
    tono: "teal",
  },
  {
    id: "camino-de-mesa",
    categoria: "hogar",
    nombre: "Camino de mesa",
    imagen: "camino-de-mesa.png",
    origen: "",
    tono: "gold",
  },
  {
    id: "taza-de-barro",
    categoria: "hogar",
    nombre: "Taza de barro pintada",
    imagen: "taza-de-barro.png",
    origen: "",
    tono: "clay",
  },
];

const destacados = [
  {
    titulo: "Blusa bordada",
    texto:
      "Conoce una de nuestras prendas bordadas y consulta las tallas disponibles.",
    imagen: "blusa-bordada.png",
    producto: "blusa-bordada",
  },
  {
    titulo: "Bolsas tejidas al mayoreo",
    texto:
      "Pide una cotización desde seis piezas del mismo tipo y consulta los colores disponibles.",
    imagen: "bolsa-bordada.png",
    enlace: "#mayoreo",
    cta: "Ver mayoreo",
  },
];
