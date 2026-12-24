const $ = (s) => document.querySelector(s);
const soles = (n) => `S/ ${n.toFixed(2)}`;
const PARA = { ella: "Para ella", el: "Para él", unisex: "Unisex" };
const ESTILO = { fresco: "Fresco", dulce: "Dulce", intenso: "Intenso" };

function leer(clave, porDefecto) {
  try { return JSON.parse(localStorage.getItem(clave)) ?? porDefecto; } catch { return porDefecto; }
}
function guardar(clave, valor) {
  try { localStorage.setItem(clave, JSON.stringify(valor)); } catch { /* navegación privada */ }
}

const productos = [
  ...AROMAS.map((a) => ({ ...a, tipo: "perfume", precio: TIENDA.precio, img: `assets/img/elixir-${a.estilo}.webp` })),
  ...(mostrarParlantes ? PARLANTES.map((p) => ({ ...p, tipo: "parlante", agotado: false })) : []),
];
const buscar = (id) => productos.find((p) => p.id === id);

let carrito = Object.fromEntries(
  Object.entries(leer("kova_carrito", {})).filter(([id, n]) => buscar(id) && !buscar(id).agotado && Number.isInteger(n) && n > 0)
);
const filtro = { estilo: "", para: "", texto: "" };

// Si el cliente llega con el enlace de un asesor, su pedido va siempre a ese asesor.
const codigo = (new URLSearchParams(location.search).get("asesor") || "").toLowerCase();
if (Object.hasOwn(ASESORES, codigo)) guardar("kova_asesor", codigo);
const asesorGuardado = leer("kova_asesor", "");
const asesorFijo = Object.hasOwn(ASESORES, asesorGuardado) ? ASESORES[asesorGuardado] : null;

// Precio más bajo para n perfumes combinando unidades sueltas y packs.
function precioPerfumes(n) {
  const mejor = [0];
  for (let i = 1; i <= n; i++) {
    mejor[i] = mejor[i - 1] + TIENDA.precio;
    for (const [cant, precio] of Object.entries(TIENDA.packs))
      if (i >= cant) mejor[i] = Math.min(mejor[i], mejor[i - cant] + precio);
  }
  return mejor[n];
}

function resumen() {
  const lineas = Object.entries(carrito).map(([id, n]) => ({ p: buscar(id), n }));
  const nPerfumes = lineas.filter((l) => l.p.tipo === "perfume").reduce((t, l) => t + l.n, 0);
  const otros = lineas.filter((l) => l.p.tipo !== "perfume").reduce((t, l) => t + l.n * l.p.precio, 0);
  const normal = nPerfumes * TIENDA.precio + otros;
  const total = precioPerfumes(nPerfumes) + otros;
  return { lineas, nPerfumes, unidades: lineas.reduce((t, l) => t + l.n, 0), normal, total, ahorro: normal - total };
}

const sinTildes = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

function pintarCatalogo() {
  const texto = sinTildes(filtro.texto.trim());
  const lista = productos.filter((p) =>
    (!filtro.estilo || p.estilo === filtro.estilo) &&
    (!filtro.para || p.para === filtro.para || (p.para === "unisex" && filtro.para !== "")) &&
    (!texto || sinTildes(`${p.nombre} ${p.casa || ""}`).includes(texto))
  );
  $("#cuenta").textContent = lista.length === 1 ? "1 aroma" : `${lista.length} aromas`;
  $("#vacio").hidden = lista.length > 0;
  $("#catalogo").innerHTML = lista.map((p) => {
    const n = carrito[p.id] || 0;
    const perfume = p.tipo === "perfume";
    return `<li class="ficha${p.agotado ? " agotado" : ""}">
      <img src="${p.img}" alt="${perfume ? "Frasco y caja de Elixir Perfumes" : p.nombre}" width="760" height="815" loading="lazy">
      <div class="ficha-texto">
        ${perfume ? `<p class="inspirado">Inspirado en</p>` : ""}
        <h3>${p.nombre}</h3>
        ${perfume ? `<p class="casa">de ${p.casa}</p><p class="datos">${ESTILO[p.estilo]} · ${PARA[p.para]} · ${TIENDA.tamano}</p>` : ""}
        <div class="ficha-pie">
          <span class="precio">${soles(p.precio)}</span>
          ${p.agotado ? `<span class="aviso-agotado">Agotado</span>` : n
            ? cantidad(p, n)
            : `<button class="btn btn-linea" data-mas="${p.id}" aria-label="Agregar ${p.nombre}">Agregar</button>`}
        </div>
      </div></li>`;
  }).join("");
}

const cantidad = (p, n) => `<span class="cantidad">
  <button data-menos="${p.id}" aria-label="Quitar uno de ${p.nombre}">−</button><b>${n}</b>
  <button data-mas="${p.id}" aria-label="Agregar uno de ${p.nombre}">+</button></span>`;

function pintarCarrito() {
  const r = resumen();
  document.querySelectorAll("[data-unidades]").forEach((e) => (e.textContent = r.unidades));
  $("#barra").hidden = r.unidades === 0;
  $("#barra-total").textContent = soles(r.total);
  $("#lineas").innerHTML = r.lineas.map(({ p, n }) => `<li>
    <img src="${p.img}" alt="" width="64" height="68">
    <div><b>${p.nombre}</b><small>${p.casa ? `Elixir, ${TIENDA.tamano}` : ""}</small></div>${cantidad(p, n)}</li>`).join("");
  $("#pedido-vacio").hidden = r.unidades > 0;
  $("#pedido-pie").hidden = r.unidades === 0;
  $("#total").textContent = soles(r.total);
  $("#ahorro-fila").hidden = r.ahorro < 0.01;
  $("#ahorro").textContent = `− ${soles(r.ahorro)}`;
  $("#normal").textContent = soles(r.normal);

  const extra = precioPerfumes(r.nPerfumes + 1) - precioPerfumes(r.nPerfumes);
  $("#sugerencia").hidden = !(r.nPerfumes > 0 && extra < TIENDA.precio - 0.01);
  $("#sugerencia").textContent = `Agrega otro perfume por solo ${soles(extra)} más.`;
}

function cambiar(id, delta) {
  const p = buscar(id);
  if (!p || p.agotado) return;
  const n = Math.min(20, (carrito[id] || 0) + delta);
  if (n > 0) carrito[id] = n; else delete carrito[id];
  guardar("kova_carrito", carrito);
  // Al repintar se pierde el botón pulsado: devolvemos el foco para quien usa teclado.
  const zona = document.activeElement?.closest("#catalogo, #lineas");
  pintarCatalogo();
  pintarCarrito();
  if (zona) (zona.querySelector(`[data-${delta > 0 ? "mas" : "menos"}="${id}"]`) || zona.querySelector(`[data-mas="${id}"]`))?.focus({ preventScroll: true });
  $("#anuncio").textContent = `${p.nombre}: ${carrito[id] || 0} en tu pedido`;
}

function mensaje(asesor) {
  const r = resumen();
  return [
    `Hola ${asesor.nombre.split(" ")[0]}, quiero hacer este pedido en Kova Store:`,
    "",
    ...r.lineas.map(({ p, n }) => `• ${n} x ${p.tipo === "perfume" ? `Elixir inspirado en ${p.nombre} (${p.casa})` : p.nombre}`),
    "",
    ...(r.ahorro >= 0.01 ? [`Precio normal: ${soles(r.normal)}`, `Descuento por pack: -${soles(r.ahorro)}`] : []),
    `*Total sin envío: ${soles(r.total)}*`,
    "",
    "Mi nombre:",
    "Mi ciudad:",
    "",
    "¿Me confirmas disponibilidad, costo de envío y fecha de entrega?",
  ].join("\n");
}

function enviarA(asesor) {
  window.open(`https://wa.me/${asesor.telefono}?text=${encodeURIComponent(mensaje(asesor))}`, "_blank", "noopener");
}

document.addEventListener("click", (e) => {
  const b = e.target.closest("button, [data-cerrar]");
  if (!b) return;
  if (b.dataset.mas) cambiar(b.dataset.mas, 1);
  else if (b.dataset.menos) cambiar(b.dataset.menos, -1);
  else if (b.dataset.filtro) {
    const { filtro: grupo, valor } = b.dataset;
    filtro[grupo] = filtro[grupo] === valor ? "" : valor;
    document.querySelectorAll(`[data-filtro="${grupo}"]`).forEach((x) => x.setAttribute("aria-pressed", x.dataset.valor === filtro[grupo]));
    pintarCatalogo();
  } else if (b.hasAttribute("data-abrir-pedido")) $("#pedido").showModal();
  else if (b.hasAttribute("data-cerrar")) b.closest("dialog").close();
  else if (b.id === "limpiar") {
    Object.assign(filtro, { estilo: "", para: "", texto: "" });
    $("#buscar").value = "";
    document.querySelectorAll("[data-filtro]").forEach((x) => x.setAttribute("aria-pressed", "false"));
    pintarCatalogo();
  } else if (b.id === "pedir") {
    if (asesorFijo) enviarA(asesorFijo); else $("#asesores").showModal();
  } else if (b.dataset.asesor) { $("#asesores").close(); enviarA(ASESORES[b.dataset.asesor]); }
});
document.querySelectorAll("dialog").forEach((d) => d.addEventListener("click", (e) => { if (e.target === d) d.close(); }));
$("#buscar").addEventListener("input", (e) => { filtro.texto = e.target.value; pintarCatalogo(); });

$("#lista-asesores").innerHTML = Object.entries(ASESORES).map(([id, a]) => `<li><button data-asesor="${id}">
  <b>${a.nombre}</b><span>${a.telefono.slice(2).replace(/(\d{3})(?=\d)/g, "$1 ")}</span></button></li>`).join("");
$("#pedir").textContent = asesorFijo ? `Pedir a ${asesorFijo.nombre.split(" ")[0]} por WhatsApp` : "Pedir por WhatsApp";
document.querySelectorAll("[data-total-aromas]").forEach((e) => (e.textContent = AROMAS.length));
pintarCatalogo();
pintarCarrito();
