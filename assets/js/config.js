// ============================================================
//  DATOS DE LA TIENDA: esto es lo único que necesitas editar.
// ============================================================
const TIENDA = {
  precio: 99.9,                 // precio por perfume
  packs: { 2: 149, 3: 219 },    // cantidad: precio del pack
  tamano: "55 ml",              // según la caja de Elixir Perfumes
  entrega: "4 días",

  // Datos legales del Libro de Reclamaciones. Complétalos antes de publicar.
  razonSocial: "",
  ruc: "",
  direccion: "",
};

// El código sirve para el enlace propio de cada asesor: tutienda.com/?asesor=yuly
const ASESORES = {
  yuly:   { nombre: "Yuly Huaman",     telefono: "51921664649" },
  carmen: { nombre: "Carmen Ramirez",  telefono: "51931115218" },
  yaceli: { nombre: "Yaceli Guerrero", telefono: "51910296387" },
  diana:  { nombre: "Diana del Rocio", telefono: "51948561093" },
  samy:   { nombre: "Samy Garcia",     telefono: "51928847013" },
  helen:  { nombre: "Helen Huaman",    telefono: "51917121375" },
};

// [código, aroma en el que se inspira, casa, estilo, para, agotado]
// estilo: fresco | dulce | intenso     para: ella | el | unisex
const AROMAS = [
  ["sauvage-elixir", "Sauvage Elixir", "Dior", "intenso", "el"],
  ["good-girl", "Good Girl", "Carolina Herrera", "dulce", "ella"],
  ["9pm", "9PM", "Afnan", "dulce", "el"],
  ["miss-dior", "Miss Dior Parfum", "Dior", "dulce", "ella"],
  ["bleu-chanel", "Bleu de Chanel", "Chanel", "fresco", "el"],
  ["212-vip-rose", "212 VIP Rosé", "Carolina Herrera", "dulce", "ella"],
  ["le-male-elixir", "Le Male Elixir", "Jean Paul Gaultier", "intenso", "el"],
  ["lost-cherry", "Lost Cherry", "Tom Ford", "dulce", "unisex"],
  ["khamrah-waha", "Khamrah Waha", "Lattafa", "dulce", "unisex"],
  ["acqua-di-gio", "Acqua di Giò Profumo", "Giorgio Armani", "fresco", "el"],
  ["my-way", "My Way", "Giorgio Armani", "dulce", "ella"],
  ["erba-pura", "Erba Pura", "Xerjoff", "fresco", "unisex"],
  ["scandal", "Scandal", "Jean Paul Gaultier", "dulce", "ella"],
  ["born-in-roma", "Uomo Born in Roma", "Valentino", "intenso", "el"],
  ["born-in-roma-intense", "Born in Roma Intense", "Valentino", "intenso", "el"],
  ["fantasy", "Fantasy", "Britney Spears", "dulce", "ella"],
  ["invictus-victory", "Invictus Victory Elixir", "Paco Rabanne", "intenso", "el"],
  ["polo-blue", "Polo Blue", "Ralph Lauren", "fresco", "el"],
  ["ultra-male", "Ultra Male", "Jean Paul Gaultier", "dulce", "el"],
  ["9pm-rebel", "9PM Rebel", "Afnan", "dulce", "el"],
  ["9am-dive", "9AM Dive", "Afnan", "fresco", "unisex"],
  ["9pm-night-out", "9PM Night Out", "Afnan", "intenso", "el"],
  ["costa-azzurra", "Costa Azzurra", "Tom Ford", "fresco", "unisex"],
  ["eclaire", "Eclaire", "Lattafa", "dulce", "ella"],
  ["most-wanted", "The Most Wanted", "Azzaro", "intenso", "el"],
  ["most-wanted-parfum", "The Most Wanted Parfum", "Azzaro", "intenso", "el"],
  ["club-de-nuit", "Club de Nuit Intense", "Armaf", "intenso", "el"],
  ["odyssey-mandarin", "Odyssey Mandarin Sky", "Armaf", "fresco", "el"],
  ["odyssey-dubai", "Odyssey Dubai Chocolate", "Armaf", "dulce", "unisex"],
  ["odyssey-aqua", "Odyssey Aqua Edition", "Armaf", "fresco", "el"],
  ["can-can", "Can Can", "Paris Hilton", "dulce", "ella"],
  ["erba-gold", "Erba Gold", "Xerjoff", "fresco", "unisex"],
  ["toy-boy", "Toy Boy", "Moschino", "intenso", "el"],
  ["hawas-ice", "Hawas Ice", "Rasasi", "fresco", "el"],
  ["eros-flame", "Eros Flame", "Versace", "intenso", "el"],
  ["phantom-elixir", "Phantom Elixir", "Paco Rabanne", "intenso", "el"],
  ["light-blue", "Light Blue Pour Homme", "Dolce & Gabbana", "fresco", "el"],
  ["cr7", "CR7", "Cristiano Ronaldo", "fresco", "el"],
  ["layton", "Layton", "Parfums de Marly", "intenso", "unisex"],
  ["tobacco-vanille", "Tobacco Vanille", "Tom Ford", "intenso", "unisex"],
  ["asad-bourbon", "Asad Bourbon", "Lattafa", "intenso", "unisex"],
  ["212-vip-black", "212 VIP Black", "Carolina Herrera", "intenso", "el"],
  ["bad-boy", "Bad Boy", "Carolina Herrera", "intenso", "el"],
  ["fahrenheit", "Fahrenheit", "Dior", "intenso", "el"],
  ["cloud", "Cloud", "Ariana Grande", "dulce", "ella", true],
].map(([id, nombre, casa, estilo, para, agotado = false]) => ({ id, nombre, casa, estilo, para, agotado }));

// Parlantes en pausa: no se muestran en la tienda.
// Cambia "mostrarParlantes" a true solo si son productos originales de la marca
// que aparece en ellos, y reemplaza las fotos por fotos propias.
const mostrarParlantes = false;
const PARLANTES = [
  { id: "spk-1", nombre: "Go 4 Pro", precio: 149.9, img: "https://i.pinimg.com/736x/ed/28/19/ed2819d54d87fb152fdf1926b8db7567.jpg" },
  { id: "spk-3", nombre: "Flip 6", precio: 199.9, img: "https://i.pinimg.com/736x/d6/65/4c/d6654c3194eb66d44d7c5b660b7a1b7d.jpg" },
  { id: "spk-2", nombre: "Xtreem 3 Mini Led", precio: 249.9, img: "https://i.pinimg.com/736x/3d/6f/6e/3d6f6e0a8826b31ee840722ae2c72d01.jpg" },
  { id: "spk-4", nombre: "Boomsbox 6 Mini", precio: 299.9, img: "https://i.pinimg.com/736x/e1/2c/4b/e12c4b60d070ccdaf8f26ac18722c3eb.jpg" },
  { id: "spk-5", nombre: "Xtreem 5", precio: 499.9, img: "https://i.pinimg.com/736x/4b/24/a4/4b24a4e43aca71571c1fb4716470939a.jpg" },
];
