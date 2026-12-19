// =========================================================
// Tienda Austro · Datos de productos
// Diseño Web · Semana 8 · Sistemas de maquetación con Astro
// =========================================================

export const productos = [
  {
    id: 1,
    nombre: "Sombrero de paja toquilla",
    categoria: "Sombreros",
    precio: 45.0,
    imagen: "/img/sombrero.svg",
    descripcion: "Tejido a mano en Sígsig. Fresco, liviano y enrollable.",
    destacado: true,
  },
  {
    id: 2,
    nombre: "Jarrón de cerámica",
    categoria: "Cerámica",
    precio: 28.5,
    imagen: "/img/jarron.svg",
    descripcion: "Cerámica esmaltada con motivos cañaris, hecha en Cuenca.",
    destacado: true,
  },
  {
    id: 3,
    nombre: "Aretes de filigrana",
    categoria: "Joyería",
    precio: 35.0,
    imagen: "/img/aretes.svg",
    descripcion: "Plata 950 trabajada hilo por hilo en Chordeleg.",
    destacado: true,
  },
  {
    id: 4,
    nombre: "Macana de Gualaceo",
    categoria: "Textiles",
    precio: 60.0,
    imagen: "/img/poncho.svg",
    descripcion: "Chal tejido con la técnica ancestral del ikat.",
    destacado: false,
  },
  {
    id: 5,
    nombre: "Taza de barro",
    categoria: "Cerámica",
    precio: 8.75,
    imagen: "/img/taza.svg",
    descripcion: "Ideal para el café de la mañana o un agua de pítimas.",
    destacado: false,
  },
  {
    id: 6,
    nombre: "Bolso de paja",
    categoria: "Accesorios",
    precio: 22.0,
    imagen: "/img/bolso.svg",
    descripcion: "Bolso tejido, resistente y perfecto para el mercado.",
    destacado: false,
  },
  {
    id: 7,
    nombre: "Cartera de paja",
    categoria: "Accesorios",
    precio: 25.0,
    imagen: "/img/carterita.avif",
    descripcion: "Cartera tejida, resistente y perfecta para el mercado.",
    destacado: false,
  },
  {
    id: 8,
    nombre: "Collar de perlas",
    categoria: "Accesorios",
    precio: 14.50,
    imagen: "/img/collar.jpg",
    descripcion: "Collar de perlas naturales, elaborado a mano en Quito.",
    destacado: false,
  },

   {
    id: 9,
    nombre: "Juego de té de cerámica",
    categoria: "Varios",
    precio: 14.50,
    imagen: "/img/vajillas.jfif",
    descripcion: "Juego de té de cerámica, elaborado a mano en Cuenca.",
    destacado: false,
  },
];

// Convierte texto con tildes o espacios en una ruta limpia: "Cerámica" → "ceramica"
export function crearSlug(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, "-");
}

// Lista única de categorías
export const categorias = [...new Set(productos.map((p) => p.categoria))];