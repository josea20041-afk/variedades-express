// ==========================================
// DATOS DE LOS PRODUCTOS  (ÚNICO lugar donde se editan)
// Para cambiar una imagen: modifica el campo  img
//   - carpeta local:  img: "imagenes/mi-foto.jpg"
//   - desde internet: img: "https://sitio.com/foto.jpg"
// El carrito NO guarda imágenes, solo id y cantidad, por eso el cambio se ve siempre.
// ==========================================
const CATEGORIAS = [{"id": "hogar", "nombre": "Hogar y Cocina", "icono": "🏠", "img": "imagenes/iconos/hogar.png", "lema": "Todo para equipar y decorar tu casa", "subs": ["Cocina", "Dormitorio y decoración"]}, {"id": "tecnologia", "nombre": "Tecnología", "icono": "💻", "img": "imagenes/iconos/tecnologia.png", "lema": "Lo último en gadgets y accesorios", "subs": ["Audio", "Computación", "Móviles y energía", "Almacenamiento"]}, {"id": "ropa", "nombre": "Ropa y Accesorios", "icono": "👕", "img": "imagenes/iconos/ropa.png", "lema": "Estilo para todos los días", "subs": ["Ropa casual", "Mujer", "Calzado", "Accesorios"]}, {"id": "escolar", "nombre": "Útiles Escolares", "icono": "🎒", "img": "imagenes/iconos/escolar.png", "lema": "Listos para el regreso a clases", "subs": ["Mochilas y loncheras", "Cuadernos y papel", "Escritura y colores", "Accesorios escolares"]}, {"id": "oficina", "nombre": "Oficina y Papelería", "icono": "📎", "img": "imagenes/iconos/oficina.png", "lema": "Todo para trabajar mejor", "subs": ["Mobiliario", "Papelería", "Escritorio"]}];

const productos = [
    {"id": 1, "cat": "hogar", "sub": "Cocina", "nombre": "Licuadora de vaso 600W", "desc": "Vaso de vidrio y 3 velocidades para jugos y batidos.", "precio": 34.9, "antes": 43.5, "destacado": true, "img": "imagenes/producto1.jpg", "stock": 19, "etiqueta": "Más vendido"},
    {"id": 2, "cat": "hogar", "sub": "Cocina", "nombre": "Freidora de aire 4L", "desc": "Cocina con poco aceite, crujiente y rápida.", "precio": 79.0, "antes": 92.5, "destacado": true, "img": "imagenes/producto2.jpg", "stock": 30, "etiqueta": ""},
    {"id": 3, "cat": "hogar", "sub": "Cocina", "nombre": "Set de ollas antiadherentes", "desc": "8 piezas aptas para todo tipo de cocina.", "precio": 64.9, "antes": 86.5, "destacado": true, "img": "imagenes/producto3.jpg", "stock": 41, "etiqueta": ""},
    {"id": 4, "cat": "hogar", "sub": "Cocina", "nombre": "Cafetera eléctrica 12 tazas", "desc": "Jarra de vidrio y filtro permanente.", "precio": 36.5, "antes": 0, "destacado": false, "img": "imagenes/producto4.jpg", "stock": 17, "etiqueta": ""},
    {"id": 5, "cat": "hogar", "sub": "Cocina", "nombre": "Microondas digital 20L", "desc": "Panel digital y 8 programas automáticos.", "precio": 89.0, "antes": 0, "destacado": false, "img": "imagenes/producto5.jpg", "stock": 28, "etiqueta": ""},
    {"id": 6, "cat": "hogar", "sub": "Dormitorio y decoración", "nombre": "Juego de sábanas queen", "desc": "Microfibra suave, 4 piezas, no destiñe.", "precio": 28.5, "antes": 0, "destacado": false, "img": "imagenes/producto6.jpg", "stock": 39, "etiqueta": ""},
    {"id": 7, "cat": "hogar", "sub": "Dormitorio y decoración", "nombre": "Almohada memory foam", "desc": "Soporte cervical que se adapta a tu cuello.", "precio": 22.0, "antes": 0, "destacado": false, "img": "imagenes/producto7.jpg", "stock": 15, "etiqueta": ""},
    {"id": 8, "cat": "hogar", "sub": "Dormitorio y decoración", "nombre": "Lámpara de mesa LED", "desc": "Luz cálida regulable con puerto USB.", "precio": 18.9, "antes": 20.5, "destacado": false, "img": "imagenes/producto8.jpg", "stock": 26, "etiqueta": ""},
    {"id": 25, "cat": "hogar", "sub": "Cocina", "nombre": "Hervidor eléctrico 1.8L", "desc": "Apagado automático y base giratoria.", "precio": 21.5, "antes": 0, "destacado": false, "img": "imagenes/producto25.jpg", "stock": 38, "etiqueta": ""},
    {"id": 26, "cat": "hogar", "sub": "Dormitorio y decoración", "nombre": "Juego de toallas 6 piezas", "desc": "Algodón absorbente de secado rápido.", "precio": 26.0, "antes": 0, "destacado": false, "img": "imagenes/producto26.jpg", "stock": 14, "etiqueta": "Nuevo"},
    {"id": 9, "cat": "tecnologia", "sub": "Audio", "nombre": "Audífonos Bluetooth", "desc": "Inalámbricos con 20 horas de batería.", "precio": 29.9, "antes": 37.0, "destacado": true, "img": "imagenes/producto9.jpg", "stock": 3, "etiqueta": "Más vendido"},
    {"id": 10, "cat": "tecnologia", "sub": "Audio", "nombre": "Parlante Bluetooth portátil", "desc": "Resistente al agua con sonido potente.", "precio": 39.0, "antes": 0, "destacado": true, "img": "imagenes/producto10.jpg", "stock": 13, "etiqueta": ""},
    {"id": 11, "cat": "tecnologia", "sub": "Computación", "nombre": "Mouse inalámbrico", "desc": "Ergonómico, receptor USB y silencioso.", "precio": 12.5, "antes": 0, "destacado": true, "img": "imagenes/producto11.jpg", "stock": 24, "etiqueta": ""},
    {"id": 12, "cat": "tecnologia", "sub": "Computación", "nombre": "Teclado mecánico", "desc": "Switches azules con luz LED.", "precio": 42.0, "antes": 49.0, "destacado": false, "img": "imagenes/producto12.jpg", "stock": 35, "etiqueta": ""},
    {"id": 13, "cat": "tecnologia", "sub": "Móviles y energía", "nombre": "Smartwatch deportivo", "desc": "Pulsómetro, pasos y notificaciones.", "precio": 49.9, "antes": 66.5, "destacado": false, "img": "imagenes/producto13.jpg", "stock": 11, "etiqueta": ""},
    {"id": 14, "cat": "tecnologia", "sub": "Móviles y energía", "nombre": "Power bank 10000 mAh", "desc": "Dos puertos y pantalla de carga.", "precio": 21.9, "antes": 0, "destacado": false, "img": "imagenes/producto14.jpg", "stock": 22, "etiqueta": ""},
    {"id": 15, "cat": "tecnologia", "sub": "Computación", "nombre": "Webcam HD 1080p", "desc": "Micrófono integrado para clases y reuniones.", "precio": 27.5, "antes": 0, "destacado": false, "img": "imagenes/producto15.jpg", "stock": 33, "etiqueta": ""},
    {"id": 16, "cat": "tecnologia", "sub": "Almacenamiento", "nombre": "Disco duro externo 1TB", "desc": "Portátil con cable USB 3.0.", "precio": 58.9, "antes": 0, "destacado": false, "img": "imagenes/producto16.jpg", "stock": 9, "etiqueta": ""},
    {"id": 27, "cat": "tecnologia", "sub": "Móviles y energía", "nombre": "Cargador rápido 20W", "desc": "Carga veloz para celular y tablet.", "precio": 13.75, "antes": 0, "destacado": false, "img": "imagenes/producto27.jpg", "stock": 3, "etiqueta": ""},
    {"id": 28, "cat": "tecnologia", "sub": "Almacenamiento", "nombre": "Memoria USB 128GB", "desc": "Alta velocidad USB 3.0.", "precio": 14.9, "antes": 0, "destacado": false, "img": "imagenes/producto28.jpg", "stock": 36, "etiqueta": "Nuevo"},
    {"id": 17, "cat": "ropa", "sub": "Ropa casual", "nombre": "Camiseta de algodón básica", "desc": "Corte regular, varios colores.", "precio": 7.9, "antes": 0, "destacado": true, "img": "imagenes/producto17.jpg", "stock": 20, "etiqueta": "Más vendido"},
    {"id": 18, "cat": "ropa", "sub": "Ropa casual", "nombre": "Jeans slim fit", "desc": "Mezclilla elástica, cómodo y durable.", "precio": 24.9, "antes": 0, "destacado": true, "img": "imagenes/producto18.jpg", "stock": 3, "etiqueta": ""},
    {"id": 19, "cat": "ropa", "sub": "Ropa casual", "nombre": "Hoodie con capucha", "desc": "Felpa interior suave, bolsillo canguro.", "precio": 22.5, "antes": 28.0, "destacado": true, "img": "imagenes/producto19.jpg", "stock": 42, "etiqueta": ""},
    {"id": 20, "cat": "ropa", "sub": "Mujer", "nombre": "Vestido casual floral", "desc": "Tela fresca ideal para el clima tropical.", "precio": 19.99, "antes": 0, "destacado": false, "img": "imagenes/producto20.jpg", "stock": 18, "etiqueta": ""},
    {"id": 21, "cat": "ropa", "sub": "Calzado", "nombre": "Zapatos deportivos running", "desc": "Suela amortiguada y malla transpirable.", "precio": 39.9, "antes": 53.0, "destacado": false, "img": "imagenes/producto21.jpg", "stock": 29, "etiqueta": ""},
    {"id": 22, "cat": "ropa", "sub": "Accesorios", "nombre": "Gorra deportiva", "desc": "Ajustable con visera curva.", "precio": 8.75, "antes": 0, "destacado": false, "img": "imagenes/producto22.jpg", "stock": 40, "etiqueta": ""},
    {"id": 23, "cat": "ropa", "sub": "Accesorios", "nombre": "Lentes de sol polarizados", "desc": "Protección UV400 y estuche.", "precio": 13.9, "antes": 16.0, "destacado": false, "img": "imagenes/producto23.jpg", "stock": 16, "etiqueta": ""},
    {"id": 24, "cat": "ropa", "sub": "Accesorios", "nombre": "Bolso tipo tote", "desc": "Amplio con cierre magnético.", "precio": 16.5, "antes": 0, "destacado": false, "img": "imagenes/producto24.jpg", "stock": 27, "etiqueta": ""},
    {"id": 29, "cat": "ropa", "sub": "Ropa casual", "nombre": "Pantalón jogger", "desc": "Puño elástico y cintura ajustable.", "precio": 18.75, "antes": 0, "destacado": false, "img": "imagenes/producto29.jpg", "stock": 12, "etiqueta": ""},
    {"id": 30, "cat": "ropa", "sub": "Ropa casual", "nombre": "Polo piqué clásico", "desc": "Ideal para uniforme o diario.", "precio": 10.5, "antes": 0, "destacado": false, "img": "imagenes/producto30.jpg", "stock": 23, "etiqueta": "Nuevo"},
    {"id": 31, "cat": "escolar", "sub": "Mochilas y loncheras", "nombre": "Mochila escolar reforzada", "desc": "Varios compartimentos y espalda acolchada.", "precio": 29.9, "antes": 35.0, "destacado": true, "img": "imagenes/producto31.jpg", "stock": 34, "etiqueta": "Más vendido"},
    {"id": 32, "cat": "escolar", "sub": "Mochilas y loncheras", "nombre": "Lonchera térmica", "desc": "Conserva la temperatura, con bolsillo extra.", "precio": 11.5, "antes": 0, "destacado": true, "img": "imagenes/producto32.jpg", "stock": 10, "etiqueta": ""},
    {"id": 33, "cat": "escolar", "sub": "Cuadernos y papel", "nombre": "Cuaderno universitario 100 hojas", "desc": "Rayado, tapa dura y espiral doble.", "precio": 2.75, "antes": 0, "destacado": true, "img": "imagenes/producto33.jpg", "stock": 21, "etiqueta": ""},
    {"id": 34, "cat": "escolar", "sub": "Cuadernos y papel", "nombre": "Block de dibujo A4", "desc": "40 hojas de 120 g, apto para color.", "precio": 3.6, "antes": 0, "destacado": false, "img": "imagenes/producto34.jpg", "stock": 32, "etiqueta": ""},
    {"id": 35, "cat": "escolar", "sub": "Escritura y colores", "nombre": "Lápices de colores x24", "desc": "Colores vivos y mina resistente.", "precio": 5.5, "antes": 0, "destacado": false, "img": "imagenes/producto35.jpg", "stock": 8, "etiqueta": ""},
    {"id": 36, "cat": "escolar", "sub": "Escritura y colores", "nombre": "Marcadores de colores x12", "desc": "Punta media, tinta lavable.", "precio": 4.95, "antes": 0, "destacado": false, "img": "imagenes/producto36.jpg", "stock": 3, "etiqueta": "Nuevo"},
    {"id": 37, "cat": "escolar", "sub": "Escritura y colores", "nombre": "Resaltadores pastel x6", "desc": "Colores suaves que no traspasan.", "precio": 4.2, "antes": 0, "destacado": false, "img": "imagenes/producto37.jpg", "stock": 30, "etiqueta": ""},
    {"id": 38, "cat": "escolar", "sub": "Accesorios escolares", "nombre": "Calculadora científica", "desc": "240 funciones, ideal para colegio.", "precio": 16.9, "antes": 0, "destacado": false, "img": "imagenes/producto38.jpg", "stock": 41, "etiqueta": ""},
    {"id": 39, "cat": "escolar", "sub": "Accesorios escolares", "nombre": "Estuche triple cierre", "desc": "Tres compartimentos, tela resistente.", "precio": 6.25, "antes": 0, "destacado": false, "img": "imagenes/producto39.jpg", "stock": 17, "etiqueta": ""},
    {"id": 40, "cat": "escolar", "sub": "Accesorios escolares", "nombre": "Botella hidratante 750 ml", "desc": "Libre de BPA, tapa antiderrame.", "precio": 7.95, "antes": 0, "destacado": false, "img": "imagenes/producto40.jpg", "stock": 28, "etiqueta": ""},
    {"id": 41, "cat": "oficina", "sub": "Mobiliario", "nombre": "Silla ergonómica de oficina", "desc": "Respaldo de malla y soporte lumbar.", "precio": 89.0, "antes": 111.0, "destacado": true, "img": "imagenes/producto41.jpg", "stock": 39, "etiqueta": "Más vendido"},
    {"id": 42, "cat": "oficina", "sub": "Mobiliario", "nombre": "Escritorio compacto", "desc": "Superficie amplia con cajón lateral.", "precio": 74.5, "antes": 0, "destacado": true, "img": "imagenes/producto42.jpg", "stock": 15, "etiqueta": "Nuevo"},
    {"id": 43, "cat": "oficina", "sub": "Papelería", "nombre": "Resma de papel carta 500 h", "desc": "Papel blanco de 75 g para impresión.", "precio": 5.95, "antes": 0, "destacado": true, "img": "imagenes/producto43.jpg", "stock": 26, "etiqueta": ""},
    {"id": 44, "cat": "oficina", "sub": "Papelería", "nombre": "Bolígrafos azules x12", "desc": "Punta de 1.0 mm de escritura suave.", "precio": 2.99, "antes": 0, "destacado": false, "img": "imagenes/producto44.jpg", "stock": 37, "etiqueta": ""},
    {"id": 45, "cat": "oficina", "sub": "Papelería", "nombre": "Post-it de colores x5", "desc": "Bloques adhesivos de 3x3 pulgadas.", "precio": 3.5, "antes": 0, "destacado": false, "img": "imagenes/producto45.jpg", "stock": 3, "etiqueta": ""},
    {"id": 46, "cat": "oficina", "sub": "Papelería", "nombre": "Archivador A-Z", "desc": "Lomo ancho con palanca firme.", "precio": 3.95, "antes": 0, "destacado": false, "img": "imagenes/producto46.jpg", "stock": 24, "etiqueta": ""},
    {"id": 47, "cat": "oficina", "sub": "Escritorio", "nombre": "Grapadora metálica", "desc": "Grapa hasta 25 hojas sin esfuerzo.", "precio": 4.5, "antes": 0, "destacado": false, "img": "imagenes/producto47.jpg", "stock": 35, "etiqueta": ""},
    {"id": 48, "cat": "oficina", "sub": "Escritorio", "nombre": "Calculadora de escritorio", "desc": "12 dígitos con pantalla grande.", "precio": 8.95, "antes": 0, "destacado": false, "img": "imagenes/producto48.jpg", "stock": 11, "etiqueta": "Nuevo"},
    {"id": 49, "cat": "oficina", "sub": "Escritorio", "nombre": "Lámpara de escritorio LED", "desc": "Brazo flexible y 3 niveles de luz.", "precio": 16.9, "antes": 0, "destacado": false, "img": "imagenes/producto49.jpg", "stock": 22, "etiqueta": ""},
    {"id": 50, "cat": "oficina", "sub": "Escritorio", "nombre": "Organizador de escritorio", "desc": "Malla metálica con 5 compartimentos.", "precio": 11.25, "antes": 0, "destacado": false, "img": "imagenes/producto50.jpg", "stock": 33, "etiqueta": ""},
];

// ==========================================
// CONFIGURACIÓN DE LA TIENDA
// ==========================================
const MONEDA = "B/. ";          // balboas
const ITBMS = 0.07;             // impuesto de Panamá (7 %)
const TARIFAS = { "Panamá": 3.50, "Panamá Oeste": 4.00, "Colón": 6.00, "Coclé": 7.00, "Herrera": 7.00, "Los Santos": 7.50, "Veraguas": 8.00, "Chiriquí": 9.00, "Darién": 10.00, "Bocas del Toro": 10.00 };
const ZONA_METRO = ["Panamá", "Panamá Oeste"];   // zona con entrega express y entrega gratis por monto
const RECARGO_EXPRESS = 3.00;
const ENVIOS = {
    retiro:   { nombre: "Retiro en tienda", costo: 0,    dias: "hoy mismo" },
    estandar: { nombre: "Entrega a domicilio", costo: 3.50, dias: "24 a 48 horas" },
    express:  { nombre: "Entrega express a domicilio",  costo: 6.50, dias: "el mismo día" }
};
const ENVIO_GRATIS_DESDE = 50;  // la entrega a domicilio es gratis desde este subtotal (Panamá y Panamá Oeste)
function esMetro(prov) { return !prov || ZONA_METRO.includes(prov); }
function provinciaActual() { const e = document.getElementById("provincia"); return e ? e.value : ""; }
function infoEnvio(tipo, prov) {
    const base = ENVIOS[tipo];
    if (!base) return null;
    if (tipo === "retiro") return { ...base };
    const t = TARIFAS[prov] !== undefined ? TARIFAS[prov] : TARIFAS["Panamá"];
    if (tipo === "estandar") return { nombre: base.nombre, costo: t, dias: esMetro(prov) ? "24 a 48 horas" : "3 a 5 días hábiles" };
    return { nombre: base.nombre, costo: t + RECARGO_EXPRESS, dias: "el mismo día" };
}
function fechaEntrega(tipo, prov) {
    const f = d => { const x = new Date(); x.setDate(x.getDate() + d); return x.toLocaleDateString("es-PA", { weekday: "short", day: "numeric", month: "short" }); };
    if (tipo === "retiro" || tipo === "express") return "Hoy mismo";
    return esMetro(prov) ? f(1) + " – " + f(2) : f(3) + " – " + f(5);
}
const PAGOS = { tarjeta: "Tarjeta", yappy: "Yappy", transferencia: "Transferencia bancaria", contraentrega: "Pago contra entrega" };

// ---- Ediciones del dueño (modo editor): se aplican sobre los datos originales ----
const PRODUCTOS_BASE = JSON.parse(JSON.stringify(productos));
function leerEdiciones() {
    try {
        const e = JSON.parse(localStorage.getItem("ediciones_mpr") || "null");
        return e && typeof e === "object" ? { cambios: e.cambios || {}, nuevos: e.nuevos || [], borrados: e.borrados || [] } : { cambios: {}, nuevos: [], borrados: [] };
    } catch (x) { return { cambios: {}, nuevos: [], borrados: [] }; }
}
function aplicarEdiciones() {
    const e = leerEdiciones();
    e.borrados.forEach(id => { const i = productos.findIndex(p => p.id === id); if (i > -1) productos.splice(i, 1); });
    productos.forEach(p => { if (e.cambios[p.id]) Object.assign(p, e.cambios[p.id]); });
    e.nuevos.forEach(n => productos.push(n));
}
aplicarEdiciones();
function esAdmin() { try { return sessionStorage.getItem("admin_mpr") === "1"; } catch (e) { return false; } }
function barraEditor() {
    if (!esAdmin() || document.getElementById("barraEditor")) return;
    const b = document.createElement("div");
    b.id = "barraEditor";
    b.innerHTML = `🛠 <b>Modo editor</b> <a href="admin.html">Abrir panel</a> <a href="#" onclick="sessionStorage.removeItem('admin_mpr');location.reload();return false">Salir</a>`;
    document.body.appendChild(b);
}

function dinero(n) { return MONEDA + Number(n).toFixed(2); }
function iconoCat(c) {
    return c.img ? `<img class="icono-img" src="${c.img}" alt="" onerror="this.outerHTML='${c.icono}'">` : c.icono;
}
function categoriaDe(id) { return CATEGORIAS.find(c => c.id === id) || { nombre: "", icono: "🛍️" }; }
function buscarProducto(id) { return productos.find(p => p.id === Number(id)); }

// La ruta de la imagen sale SIEMPRE del campo "img" del producto (nunca se guarda en el carrito)
function rutaImagen(p) { return p.img && p.img.trim() ? p.img : "imagenes/producto" + p.id + ".jpg"; }
function imagenFallida(img) {
    img.style.display = "none";
    const f = img.nextElementSibling;
    if (f) f.style.display = "grid";
}
function etiquetaImagen(p) {
    return `<img src="${rutaImagen(p)}" alt="${p.nombre}" loading="lazy" onerror="imagenFallida(this)">` +
           `<div class="sin-foto">${categoriaDe(p.cat).icono}</div>`;
}

// ==========================================
// OBTENER / GUARDAR CARRITO (solo id y cantidad)
// ==========================================
function obtenerCarrito() {
    try {
        const c = JSON.parse(localStorage.getItem("carrito_mpr") || "[]");
        return Array.isArray(c) ? c.filter(i => buscarProducto(i.id) && i.cantidad > 0) : [];
    } catch (e) { return []; }
}
function guardarCarrito(carrito) {
    try { localStorage.setItem("carrito_mpr", JSON.stringify(carrito.map(i => ({ id: i.id, cantidad: i.cantidad })))); } catch (e) {}
}

// ==========================================
// AVISOS
// ==========================================
function mostrarAviso(texto, rojo) {
    let caja = document.getElementById("toast");
    if (!caja) { caja = document.createElement("div"); caja.id = "toast"; document.body.appendChild(caja); }
    const a = document.createElement("div");
    a.className = "aviso" + (rojo ? " rojo" : "");
    a.innerHTML = texto;
    caja.appendChild(a);
    setTimeout(() => { a.style.opacity = "0"; a.style.transition = "opacity .4s"; setTimeout(() => a.remove(), 400); }, 2800);
}

// ==========================================
// AGREGAR PRODUCTO
// ==========================================
function agregarCarrito(id, cant) {
    cant = cant || 1;
    const p = buscarProducto(id);
    if (!p) return;
    let origen = null;
    try { const t = window.event && window.event.target, c = t && t.closest ? t.closest(".producto, .modal-caja, .detalle-grid, .mini-prod") : null; origen = c && c.querySelector("img"); } catch (e) {}
    const carrito = obtenerCarrito();
    const existente = carrito.find(i => i.id === p.id);
    const actual = existente ? existente.cantidad : 0, st = stockDe(p);
    if (st <= 0) { mostrarAviso("❌ <b>" + p.nombre + "</b> está agotado.", true); return; }
    if (actual + cant > st) { mostrarAviso("⚠️ Solo quedan <b>" + st + "</b> unidades de " + p.nombre + ".", true); return; }
    if (existente) existente.cantidad += cant;
    else carrito.push({ id: p.id, cantidad: cant });
    guardarCarrito(carrito);
    actualizarContador();
    volarAlCarrito(origen);
    const c = document.getElementById("contadorCarrito");
    if (c) { c.classList.remove("salto"); void c.offsetWidth; c.classList.add("salto"); }
    if (document.getElementById("carritoContenido")) mostrarAviso("✅ <b>" + p.nombre + "</b> se agregó al carrito.");
    else setTimeout(abrirDrawer, 550);
}

// ==========================================
// CONTADOR DEL CARRITO
// ==========================================
function actualizarContador() {
    const n = obtenerCarrito().reduce((t, i) => t + i.cantidad, 0);
    const c = document.getElementById("contadorCarrito");
    if (c) c.textContent = n;
}

// ==========================================
// CÁLCULOS
// ==========================================
function calcularSubtotal() { return obtenerCarrito().reduce((t, i) => t + buscarProducto(i.id).precio * i.cantidad, 0); }
function calcularItbms() { return (calcularSubtotal() - calcularDescuento()) * ITBMS; }
const CUPONES = {
    VEX10: { tipo: "pct", valor: 0.10, txt: "10 % de descuento en tu compra" },
    ENVIOGRATIS: { tipo: "envio", txt: "entrega gratis" }
};
try { Object.assign(CUPONES, JSON.parse(localStorage.getItem("cupones_mpr") || "{}")); } catch (e) {}
function obtenerCupon() { try { const c = localStorage.getItem("cupon_mpr"); return CUPONES[c] ? c : ""; } catch (e) { return ""; } }
function calcularDescuento() {
    const c = CUPONES[obtenerCupon()];
    if (!c) return 0;
    const s = calcularSubtotal();
    if (c.tipo === "pct") return s * c.valor;
    if (c.tipo === "monto") return Math.min(c.valor, s);
    return 0;
}
function aplicarCupon() {
    const v = document.getElementById("cupon").value.trim().toUpperCase();
    const msg = document.getElementById("msgCupon");
    if (!CUPONES[v]) { msg.style.color = "var(--rojo)"; msg.textContent = "Cupón no válido."; return; }
    try { localStorage.setItem("cupon_mpr", v); } catch (e) {}
    actualizarTotal();
}
function quitarCupon() { localStorage.removeItem("cupon_mpr"); document.getElementById("cupon").value = ""; actualizarTotal(); }
function calcularEnvio(tipo) {
    const prov = provinciaActual(), info = infoEnvio(tipo, prov);
    if (!info) return 0;
    const c = CUPONES[obtenerCupon()];
    if (c && c.tipo === "envio") return 0;
    if (tipo === "estandar" && prov && esMetro(prov) && calcularSubtotal() >= ENVIO_GRATIS_DESDE) return 0;
    return info.costo;
}
function calcularTotal(tipoEnvio) { return calcularSubtotal() - calcularDescuento() + calcularItbms() + calcularEnvio(tipoEnvio); }

// ==========================================
// TARJETA DE PRODUCTO (se dibuja desde el arreglo "productos")
// ==========================================
function tarjetaProducto(p) {
    const oferta = p.antes ? Math.round((1 - p.precio / p.antes) * 100) : 0;
    const fav = esFavorito(p.id), st = stockDe(p);
    return `<div class="producto${st <= 0 ? " agotado-card" : ""}" data-categoria="${p.cat}" data-nombre="${p.nombre}">
        <div class="imagen-producto" onclick="abrirVista(${p.id})">${oferta ? `<span class="etiqueta-oferta">-${oferta}%</span>` : ""}${p.etiqueta ? `<span class="etiqueta-tipo ${p.etiqueta === "Nuevo" ? "nuevo" : ""}">${p.etiqueta}</span>` : ""}${etiquetaImagen(p)}
            <button class="fav${fav ? " activo" : ""}" data-id="${p.id}" onclick="event.stopPropagation();alternarFavorito(${p.id})" aria-label="Favorito">${fav ? "♥" : "♡"}</button>
            <button class="vista" onclick="event.stopPropagation();abrirVista(${p.id})" aria-label="Vista rápida">👁 Vista rápida</button>
            ${st <= 0 ? '<span class="agotado">Agotado</span>' : ""}
        </div>
        <div class="info-producto">
            <span class="categoria-tag">${categoriaDe(p.cat).nombre} › ${p.sub}</span>
            <div class="estrellas">${estrellasHtml(ratingDe(p).r)} <small>${ratingDe(p).r.toFixed(1)} (${ratingDe(p).n})</small></div>
            <h3><a href="producto.html?id=${p.id}">${p.nombre}</a></h3>
            <p>${p.desc}</p>
            <div class="precio"><strong>${dinero(p.precio)}</strong>${p.antes ? `<del>${dinero(p.antes)}</del>` : ""}<small>+ ITBMS</small></div>
            ${st > 0 && st <= 5 ? `<div class="poco-stock">🔥 ¡Últimas ${st} unidades!</div>` : ""}
            <button class="btn-add" ${st <= 0 ? "disabled" : ""} onclick="agregarCarrito(${p.id})">${st <= 0 ? "Agotado" : "🛒 Agregar al carrito"}</button>
        </div></div>`;
}
function pintar(idContenedor, lista) {
    const c = document.getElementById(idContenedor);
    if (c) c.innerHTML = lista.map(tarjetaProducto).join("");
}

// ==========================================
// CATÁLOGO: BUSCADOR, FILTRO POR CATEGORÍA Y ORDEN
// ==========================================
const estado = { cat: "todos", sub: "", q: "", orden: "recomendado", fav: false, rango: "" };
function sinTildes(t) { return t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }

function filtrarProductos() {
    const b = document.getElementById("buscador");
    estado.q = b ? b.value : estado.q;
    dibujarCatalogo();
}
function filtrarCategoria(cat) { estado.cat = cat; estado.sub = ""; estado.fav = false; dibujarCatalogo(); }
function filtrarSub(sub) { estado.sub = sub; dibujarCatalogo(); }
function filtrarFavoritos() { estado.fav = true; estado.cat = "todos"; estado.sub = ""; dibujarCatalogo(); }
function cambiarRango() { estado.rango = document.getElementById("rangoPrecio").value; dibujarCatalogo(); }
function ordenarProductos() { estado.orden = document.getElementById("ordenar").value; dibujarCatalogo(); }

function dibujarCatalogo() {
    const cont = document.getElementById("listaProductos");
    if (!cont) return;
    const q = sinTildes(estado.q.trim()), favs = obtenerFavoritos();
    const [r0, r1] = estado.rango ? estado.rango.split("-").map(Number) : [0, 1e9];
    let lista = productos.filter(p =>
        (estado.cat === "todos" || p.cat === estado.cat) &&
        (!estado.sub || p.sub === estado.sub) &&
        (!estado.fav || favs.includes(p.id)) && p.precio >= r0 && p.precio < r1 &&
        (!q || sinTildes(p.nombre + " " + p.desc + " " + p.sub + " " + categoriaDe(p.cat).nombre).includes(q)));
    if (estado.orden === "menor") lista.sort((a, b) => a.precio - b.precio);
    if (estado.orden === "mayor") lista.sort((a, b) => b.precio - a.precio);
    if (estado.orden === "nombre") lista.sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
    if (estado.orden === "ofertas") lista = lista.filter(p => p.antes).sort((a, b) => (1 - b.precio / b.antes) - (1 - a.precio / a.antes));
    cont.innerHTML = lista.length ? lista.map(tarjetaProducto).join("") :
        `<div class="vacio"><div class="ico">${estado.fav ? "💔" : "🔎"}</div><h3>${estado.fav ? "Aún no tienes favoritos" : "No encontramos productos"}</h3><p>${estado.fav ? "Toca el corazón ♡ de un producto para guardarlo aquí." : "Prueba con otra palabra o elige otra categoría."}</p></div>`;
    document.querySelectorAll("#filtrosCat button").forEach(b => b.classList.toggle("activo", estado.fav ? b.dataset.cat === "fav" : b.dataset.cat === estado.cat));
    const c = CATEGORIAS.find(x => x.id === estado.cat);
    const fs = document.getElementById("filtrosSub");
    if (fs) fs.innerHTML = c ? `<button class="${estado.sub ? "" : "activo"}" onclick="filtrarSub('')">Todo en ${c.nombre}</button>` +
        c.subs.map(s => `<button class="${estado.sub === s ? "activo" : ""}" onclick="filtrarSub('${s}')">${s}</button>`).join("") : "";
    const m = document.getElementById("migas");
    if (m) m.innerHTML = `<a href="index.html">Inicio</a> › <a href="productos.html">Productos</a>` +
        (estado.fav ? " › ❤ Favoritos" : "") + (c ? ` › <a href="#" onclick="filtrarCategoria('${c.id}');return false">${c.nombre}</a>` : "") + (estado.sub ? " › " + estado.sub : "");
    const b = document.getElementById("buscador"); if (b && b.value !== estado.q) b.value = estado.q;
    const n = document.getElementById("contadorResultados");
    if (n) n.textContent = "Mostrando " + lista.length + " de " + productos.length + " productos";
}

function iniciarCatalogo() {
    const cont = document.getElementById("listaProductos");
    if (!cont) return;
    const f = document.getElementById("filtrosCat");
    f.innerHTML = `<button data-cat="todos" onclick="filtrarCategoria('todos')">Todos</button>` +
        CATEGORIAS.map(c => `<button data-cat="${c.id}" onclick="filtrarCategoria('${c.id}')">${c.icono} ${c.nombre}</button>`).join("") +
        `<button data-cat="fav" onclick="filtrarFavoritos()">❤ Favoritos</button>`;
    const params = new URLSearchParams(location.search);
    const c = CATEGORIAS.find(x => x.id === params.get("cat"));
    if (c) { estado.cat = c.id; if (c.subs.includes(params.get("sub"))) estado.sub = params.get("sub"); }
    if (params.get("q")) estado.q = params.get("q");
    if (params.get("orden")) { estado.orden = params.get("orden"); document.getElementById("ordenar").value = estado.orden; }
    if (params.get("fav")) estado.fav = true;
    dibujarCatalogo();
}

// ==========================================
// FAVORITOS
// ==========================================
function obtenerFavoritos() { try { const f = JSON.parse(localStorage.getItem("favoritos_mpr") || "[]"); return Array.isArray(f) ? f : []; } catch (e) { return []; } }
function esFavorito(id) { return obtenerFavoritos().includes(id); }
function actualizarContadorFav() { const c = document.getElementById("contadorFav"); if (c) c.textContent = obtenerFavoritos().length; }
function alternarFavorito(id) {
    let f = obtenerFavoritos();
    const quitar = f.includes(id);
    f = quitar ? f.filter(x => x !== id) : f.concat(id);
    try { localStorage.setItem("favoritos_mpr", JSON.stringify(f)); } catch (e) {}
    document.querySelectorAll('.fav[data-id="' + id + '"]').forEach(b => { b.classList.toggle("activo", !quitar); b.textContent = quitar ? "♡" : "♥"; });
    mostrarAviso(quitar ? "💔 Quitado de favoritos." : "❤️ Agregado a favoritos.");
    actualizarContadorFav();
    if (estado.fav) dibujarCatalogo();
}

// ==========================================
// VISTA RÁPIDA
// ==========================================
let cantidadVista = 1;
function abrirVista(id) {
    const p = buscarProducto(id);
    if (!p) return;
    cerrarVista();
    cantidadVista = 1;
    const oferta = p.antes ? Math.round((1 - p.precio / p.antes) * 100) : 0;
    const m = document.createElement("div");
    m.id = "vista"; m.className = "modal";
    m.addEventListener("click", e => { if (e.target === m) cerrarVista(); });
    m.innerHTML = `<div class="modal-caja"><button class="cerrar" onclick="cerrarVista()" aria-label="Cerrar">✕</button>
        <div class="modal-img imagen-producto">${oferta ? `<span class="etiqueta-oferta">-${oferta}%</span>` : ""}${etiquetaImagen(p)}</div>
        <div class="modal-info"><span class="categoria-tag">${categoriaDe(p.cat).nombre} › ${p.sub}</span><h2>${p.nombre}</h2><p>${p.desc}</p><p><a class="ver-todo" href="producto.html?id=${p.id}">Ver detalles completos →</a></p>
            <div class="precio"><strong>${dinero(p.precio)}</strong>${p.antes ? `<del>${dinero(p.antes)}</del>` : ""}<small>+ ITBMS</small></div>
            <div class="cantidad" style="margin-bottom:16px"><button onclick="cambiarVista(-1)">−</button><strong id="vistaCant">1</strong><button onclick="cambiarVista(1)">+</button></div>
            <button class="boton" onclick="agregarCarrito(${p.id}, cantidadVista);cerrarVista()">🛒 Agregar al carrito</button></div></div>`;
    document.body.appendChild(m);
    document.body.style.overflow = "hidden";
}
function cambiarVista(d) { cantidadVista = Math.max(1, cantidadVista + d); document.getElementById("vistaCant").textContent = cantidadVista; }
function cerrarVista() { const m = document.getElementById("vista"); if (m) m.remove(); document.body.style.overflow = ""; }

// ==========================================
// BUSCADOR DEL ENCABEZADO (todas las páginas)
// ==========================================
function irCategoria(valor, q) {
    const partes = (valor || "todos").split("|"), cat = partes[0], sub = partes[1] || "";
    if (document.getElementById("listaProductos")) {
        estado.cat = cat; estado.sub = sub; estado.fav = false;
        if (q !== undefined) estado.q = q;
        dibujarCatalogo();
        window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
        let url = "productos.html?cat=" + cat;
        if (sub) url += "&sub=" + encodeURIComponent(sub);
        if (q) url += "&q=" + encodeURIComponent(q);
        location.href = url;
    }
}
function iniciarEncabezado() {
    document.querySelectorAll(".nprod").forEach(e => e.textContent = productos.length);
    const sel = document.getElementById("catHeader");
    if (sel) {
        sel.innerHTML = `<option value="todos">Categorías</option>` + CATEGORIAS.map(c =>
            `<optgroup label="${c.icono} ${c.nombre}"><option value="${c.id}">Todo en ${c.nombre}</option>` +
            c.subs.map(s => `<option value="${c.id}|${s}">› ${s}</option>`).join("") + `</optgroup>`).join("");
        sel.addEventListener("change", () => irCategoria(sel.value, document.getElementById("busquedaHeader").value.trim()));
    }
    const form = document.getElementById("busquedaGlobal");
    if (form) form.addEventListener("submit", function (e) {
        e.preventDefault();
        irCategoria(sel ? sel.value : "todos", document.getElementById("busquedaHeader").value.trim());
    });
    document.addEventListener("keydown", e => { if (e.key === "Escape") cerrarVista(); });
    actualizarContadorFav();
}
function alternarMenu() { document.querySelector("nav").classList.toggle("abierto"); }

// ==========================================
// PÁGINA DE INICIO
// ==========================================
function iniciarInicio() {
    if (!document.getElementById("destacados")) return;
    document.querySelectorAll(".nprod").forEach(e => e.textContent = productos.length);
    const menu = document.getElementById("menuCat");
    menu.innerHTML = "<h3>☰ Nuestras categorías</h3>" + CATEGORIAS.map(c =>
        `<div class="item-cat"><a href="productos.html?cat=${c.id}"><span>${iconoCat(c)} ${c.nombre}</span><em>${productos.filter(p => p.cat === c.id).length}</em></a>
            <div class="flyout">${c.subs.map(s => `<a href="productos.html?cat=${c.id}&sub=${encodeURIComponent(s)}">${s}</a>`).join("")}<a href="productos.html?cat=${c.id}" style="color:var(--ambar)">Ver todo →</a></div></div>`).join("") +
        `<div class="item-cat"><a href="productos.html?orden=ofertas"><span>🔥 Todas las ofertas</span><em>›</em></a></div>`;
    pintarTiraSubs();
    listaRec = []; mostrados = 10;
    // mezcla las categorías; los productos con foto real van primero
    [p => p.real !== false, p => p.real === false].forEach(filtro => {
        const grupos = CATEGORIAS.map(c => productos.filter(x => x.cat === c.id && filtro(x)));
        for (let i = 0; i < 12; i++) grupos.forEach(g => { if (g[i]) listaRec.push(g[i]); });
    });
    mostrarRecientes();
    pintarMiniListas();
    pintarSocial();
    const ofertas = productos.filter(p => p.antes).sort((a, b) => (1 - b.precio / b.antes) - (1 - a.precio / a.antes)).slice(0, 8);
    pintar("listaOfertas", ofertas);
    const hues = { hogar: "#ff7a45", tecnologia: "#1aa6d8", ropa: "#ff4d8d", escolar: "#7c5cff", oficina: "#22b38a" };
    document.getElementById("filasCategorias").innerHTML = CATEGORIAS.map((c, idx) => `
        <section class="contenedor" style="margin-top:44px">
            <a class="banner-cat" href="productos.html?cat=${c.id}" style="--tono:${hues[c.id]}">
                <div class="banner-txt"><span>${iconoCat(c)}</span><div><h3>${c.nombre}</h3><p>${c.lema}</p></div><b>Ver todo →</b></div>
            </a>
            <div class="titulo-seccion"><h2>${c.nombre}</h2>
                <div style="display:flex;gap:14px;align-items:center"><a class="ver-todo" href="productos.html?cat=${c.id}">Ver todos →</a>
                <div class="mini-flechas"><button onclick="moverFila('fila-${c.id}',-1)">‹</button><button onclick="moverFila('fila-${c.id}',1)">›</button></div></div></div>
            <div class="fila-scroll" id="fila-${c.id}">${productos.filter(p => p.cat === c.id).map(tarjetaProducto).join("")}</div>
        </section>`).join("");
    iniciarSlider();
    iniciarCuenta();
}
// ---------- Franja de subcategorías (estilo Jellini) ----------
const SUB_ICONOS = { "Cocina": "🍳", "Dormitorio y decoración": "🛏️", "Audio": "🎧", "Computación": "🖥️", "Móviles y energía": "🔋", "Almacenamiento": "💾",
    "Ropa casual": "👕", "Mujer": "👗", "Calzado": "👟", "Accesorios": "🕶️", "Mochilas y loncheras": "🎒", "Cuadernos y papel": "📓",
    "Escritura y colores": "✏️", "Accesorios escolares": "📐", "Mobiliario": "🪑", "Papelería": "📎", "Escritorio": "🗂️" };
const TONOS = ["#ffb020", "#ff7a45", "#ff4d5e", "#ff4d8d", "#c46cff", "#7c5cff", "#5b6cff", "#1aa6d8", "#22b3b3", "#22b38a", "#3fcf6d", "#8bd13f", "#e8c42f", "#ff9a3c", "#ff6fa8", "#4fb4ff", "#9b7bff"];
function pintarTiraSubs() {
    const caja = document.getElementById("tiraSubs");
    if (!caja) return;
    let k = 0;
    caja.innerHTML = CATEGORIAS.map(c => c.subs.map(s =>
        `<a class="tile-sub" href="productos.html?cat=${c.id}&sub=${encodeURIComponent(s)}" style="--t:${TONOS[k++ % TONOS.length]}" title="${c.nombre} › ${s}"><span>${SUB_ICONOS[s] || "🛍️"}</span><small>${s}</small></a>`).join("")).join("");
}

// ---------- Productos recientes con "Ver más" ----------
let listaRec = [], mostrados = 10;
function mostrarRecientes() {
    pintar("destacados", listaRec.slice(0, mostrados));
    const b = document.getElementById("btnMas");
    if (b && mostrados >= listaRec.length) { b.textContent = "Ver catálogo completo →"; b.onclick = () => { location.href = "productos.html"; }; }
}
function verMasProductos() { mostrados = Math.min(listaRec.length, mostrados + 10); mostrarRecientes(); }

// ---------- Mini listas por categoría ----------
const paginaMini = {};
function pintarMiniListas() {
    const caja = document.getElementById("miniListas");
    if (!caja) return;
    caja.innerHTML = CATEGORIAS.map(c => `<div class="mini-col"><div class="mini-head"><h3>${c.nombre}</h3>
        <div class="mini-flechas"><button onclick="pasarMini('${c.id}',-1)" aria-label="Anterior">‹</button><button onclick="pasarMini('${c.id}',1)" aria-label="Siguiente">›</button></div></div>
        <div id="mini-${c.id}"></div></div>`).join("");
    CATEGORIAS.forEach(c => pintarMini(c.id));
}
function pintarMini(id) {
    const l = productos.filter(p => p.cat === id), pag = paginaMini[id] || 0, c = document.getElementById("mini-" + id);
    if (!c || !l.length) return;
    let html = "";
    for (let k = 0; k < 3; k++) {
        const p = l[(pag * 3 + k) % l.length];
        html += `<div class="mini-prod" onclick="abrirVista(${p.id})"><div class="mini-img">${etiquetaImagen(p)}</div>
            <div><small>${p.sub}</small><b>${p.nombre}</b><span>${dinero(p.precio)} <i>+ ITBMS</i></span></div></div>`;
    }
    c.innerHTML = html;
}
function pasarMini(id, d) {
    const paginas = Math.ceil(productos.filter(p => p.cat === id).length / 3);
    paginaMini[id] = ((paginaMini[id] || 0) + d + paginas) % paginas;
    pintarMini(id);
}

// ---------- Redes sociales ----------
function pintarSocial() {
    const caja = document.getElementById("social");
    if (!caja) return;
    const p1 = buscarProducto(9), p2 = buscarProducto(19);
    const tarjetas = [
        { img: "imagenes/local.jpg", txt: "¡Conoce nuestro local! Todo en un solo lugar.", play: false },
        { img: p1 ? rutaImagen(p1) : "", txt: "Tecnología al mejor precio, ¡pide la tuya!", play: true },
        { img: "imagenes/local2.jpg", txt: "Lo que no vieron de nuestro equipo 🎥", play: true },
        { img: p2 ? rutaImagen(p2) : "", txt: "Ropa cómoda para todos los días 👕", play: false }
    ];
    caja.innerHTML = `<div class="social-perfil"><img src="imagenes/logo.png" alt="Variedades Express"><h3>@variedadesexpress</h3>
        <p>HORARIO: Lun - Vie 8 am - 6 pm · Sábado 8 am - 1 pm</p><p>💬 WhatsApp y TikTok aquí</p></div>
        <div class="social-cards">${tarjetas.map(t => `<a class="social-card" href="https://www.instagram.com/variedadesexpress/" target="_blank" rel="noopener">
            <div class="social-img"><img src="${t.img}" alt="" loading="lazy" onerror="this.remove()">${t.play ? '<span class="play">▶</span>' : ""}</div><p>${t.txt}</p></a>`).join("")}</div>
        <div style="text-align:center;margin-top:24px"><a class="boton boton-ig" href="https://www.instagram.com/variedadesexpress/" target="_blank" rel="noopener">📷 Síguenos en Instagram</a></div>`;
}

function moverFila(id, dir) { document.getElementById(id).scrollBy({ left: dir * 480, behavior: "smooth" }); }

let slideActual = 0, temporizadorSlider;
function irSlide(n) {
    const s = document.querySelectorAll(".slide"), d = document.querySelectorAll(".puntos button");
    slideActual = (n + s.length) % s.length;
    s.forEach((x, i) => x.classList.toggle("activa", i === slideActual));
    d.forEach((x, i) => x.classList.toggle("activa", i === slideActual));
}
function iniciarSlider() {
    const s = document.querySelectorAll(".slide");
    if (!s.length) return;
    try {
        const b = JSON.parse(localStorage.getItem("banners_mpr") || "{}");
        document.querySelectorAll(".slide-bg").forEach((img, i) => { if (b[i + 1]) img.src = b[i + 1]; });
    } catch (e) {}
    document.getElementById("puntos").innerHTML = [...s].map((_, i) => `<button onclick="irSlide(${i}); reiniciarSlider()" aria-label="Diapositiva ${i + 1}"></button>`).join("");
    irSlide(0);
    reiniciarSlider();
    const h = document.getElementById("hero");
    let x0 = null;
    h.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
    h.addEventListener("touchend", e => {
        if (x0 === null) return;
        const dx = e.changedTouches[0].clientX - x0;
        if (Math.abs(dx) > 45) { irSlide(slideActual + (dx < 0 ? 1 : -1)); reiniciarSlider(); }
        x0 = null;
    }, { passive: true });
}
function reiniciarSlider() { clearInterval(temporizadorSlider); temporizadorSlider = setInterval(() => irSlide(slideActual + 1), 6000); }

function iniciarCuenta() {
    const caja = document.getElementById("cuenta");
    if (!caja) return;
    function tic() {
        const ahora = new Date(), fin = new Date(ahora);
        fin.setDate(ahora.getDate() + ((7 - ahora.getDay()) % 7));   // hasta el domingo
        fin.setHours(23, 59, 59, 0);
        let s = Math.max(0, Math.floor((fin - ahora) / 1000));
        const d = Math.floor(s / 86400); s %= 86400;
        const h = Math.floor(s / 3600); s %= 3600;
        const m = Math.floor(s / 60); s %= 60;
        const z = n => String(n).padStart(2, "0");
        caja.innerHTML = [[d, "días"], [h, "horas"], [m, "min"], [s, "seg"]].map(x => `<div><b>${z(x[0])}</b><small>${x[1]}</small></div>`).join("");
    }
    tic(); setInterval(tic, 1000);
}

// ==========================================
// MOSTRAR CARRITO
// ==========================================
function mostrarCarrito() {
    const cont = document.getElementById("carritoContenido");
    if (!cont) return;
    const carrito = obtenerCarrito();
    if (!carrito.length) {
        cont.innerHTML = `<div class="carrito-vacio"><div class="ico">🛒</div><h2>Tu carrito está vacío</h2><p style="color:var(--muted);margin:8px 0 18px">Agrega productos desde nuestro catálogo.</p><a href="productos.html" class="boton">Ver productos</a></div>`;
    } else {
        cont.innerHTML = carrito.map(i => {
            const p = buscarProducto(i.id);
            return `<div class="item-carrito">
                <div>${`<img src="${rutaImagen(p)}" alt="${p.nombre}" onerror="this.style.visibility='hidden'">`}</div>
                <div><h3>${p.nombre}</h3><small>${categoriaDe(p.cat).nombre} · ${dinero(p.precio)} c/u</small></div>
                <div class="cantidad"><button onclick="cambiarCantidad(${p.id}, -1)" aria-label="Disminuir">−</button><strong>${i.cantidad}</strong><button onclick="cambiarCantidad(${p.id}, 1)" aria-label="Aumentar">+</button></div>
                <div class="subtotal-item">${dinero(p.precio * i.cantidad)}</div>
                <button class="boton-danger" onclick="eliminarProducto(${p.id})">Eliminar</button></div>`;
        }).join("");
    }
    actualizarTotal();
}

// ==========================================
// CAMBIAR CANTIDAD / ELIMINAR / VACIAR
// ==========================================
function cambiarCantidad(id, cambio) {
    let carrito = obtenerCarrito();
    const item = carrito.find(i => i.id === id);
    if (!item) return;
    const p = buscarProducto(id);
    if (cambio > 0 && item.cantidad + cambio > stockDe(p)) { mostrarAviso("⚠️ Solo quedan <b>" + stockDe(p) + "</b> unidades de " + p.nombre + ".", true); return; }
    item.cantidad += cambio;
    if (item.cantidad <= 0) carrito = carrito.filter(i => i.id !== id);
    guardarCarrito(carrito);
    mostrarCarrito();
    actualizarContador();
}
function eliminarProducto(id) {
    if (!confirm("¿Desea eliminar este producto del carrito?")) return;
    guardarCarrito(obtenerCarrito().filter(i => i.id !== id));
    mostrarCarrito();
    actualizarContador();
}
function vaciarCarrito() {
    if (!obtenerCarrito().length) { alert("El carrito ya está vacío."); return; }
    if (confirm("¿Está seguro de vaciar el carrito?")) {
        localStorage.removeItem("carrito_mpr");
        mostrarCarrito();
        actualizarContador();
    }
}
function actualizarTotal() {
    const set = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
    set("subtotalCarrito", calcularSubtotal().toFixed(2));
    set("itbmsCarrito", calcularItbms().toFixed(2));
    set("totalCarrito", calcularTotal().toFixed(2));
    const d = calcularDescuento(), ld = document.getElementById("lineaDescuento");
    if (ld) { ld.style.display = d > 0 ? "flex" : "none"; set("descuentoCarrito", d.toFixed(2)); }
    const msg = document.getElementById("msgCupon"), cod = obtenerCupon();
    if (msg) {
        msg.style.color = "var(--verde)";
        msg.innerHTML = cod ? `✅ ${cod}: ${CUPONES[cod].txt}. <a href="#" onclick="quitarCupon();return false" style="color:var(--ambar)">Quitar</a>` : "";
    }
    const b = document.getElementById("btnContinuar");
    if (b) b.style.opacity = obtenerCarrito().length ? "1" : ".45";
}

// ==========================================
// FORMULARIO DE COMPRA (contacto.html)
// ==========================================
function valorRadio(nombre) { const r = document.querySelector(`input[name="${nombre}"]:checked`); return r ? r.value : ""; }

function dibujarResumenPedido() {
    const cont = document.getElementById("resumenPedido");
    if (!cont) return;
    const carrito = obtenerCarrito(), envio = valorRadio("entrega");
    if (!carrito.length) {
        cont.innerHTML = `<h2>Resumen del pedido</h2><p style="color:var(--muted);margin:10px 0 16px">Aún no tienes productos.</p><a class="boton" href="productos.html">Ir al catálogo</a>`;
        return;
    }
    cont.innerHTML = `<h2>Resumen del pedido</h2>` +
        carrito.map(i => { const p = buscarProducto(i.id); return `<div class="mini-item"><span>${i.cantidad} × ${p.nombre}</span><b>${dinero(p.precio * i.cantidad)}</b></div>`; }).join("") +
        `<div style="margin-top:10px"></div>
        <div class="linea"><span>Subtotal</span><span>${dinero(calcularSubtotal())}</span></div>
        ${calcularDescuento() > 0 ? `<div class="linea"><span>Descuento (${obtenerCupon()})</span><span>− ${dinero(calcularDescuento())}</span></div>` : ""}
        <div class="linea"><span>ITBMS (7 %)</span><span>${dinero(calcularItbms())}</span></div>
        <div class="linea"><span>Entrega</span><span>${envio ? (calcularEnvio(envio) ? dinero(calcularEnvio(envio)) : "Gratis") : "—"}</span></div>
        <div class="linea total"><span>Total</span><span>${dinero(calcularTotal(envio))}</span></div>
        <a class="btn-sec" style="width:100%;margin-top:12px" href="carrito.html">✏️ Modificar carrito</a>`;
}

function marcarError(campo, mensaje) {
    const e = document.getElementById("err-" + campo), i = document.getElementById(campo);
    if (e) e.textContent = mensaje || "";
    if (i) i.classList.toggle("invalido", !!mensaje);
    return !mensaje;
}
function validarFormulario() {
    const v = id => document.getElementById(id).value.trim();
    let ok = true;
    const chk = (c, cond, msg) => { if (!marcarError(c, cond ? "" : msg)) ok = false; };
    chk("nombre", /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ' .-]{3,}$/.test(v("nombre")) && v("nombre").includes(" "), "Escribe tu nombre y apellido (solo letras).");
    chk("cedula", /^(?:PE|E|N|\d{1,2}(?:AV|PI)?)-\d{1,4}-\d{1,6}$/i.test(v("cedula")), "Formato de cédula: 8-123-4567.");
    chk("correo", /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v("correo")), "Escribe un correo válido, ej. nombre@correo.com.");
    const tel = v("telefono").replace(/\D/g, "").replace(/^507/, "");
    chk("telefono", tel.length === 7 || tel.length === 8, "Teléfono de 7 u 8 dígitos, ej. 6123-4567.");
    chk("provincia", v("provincia") !== "", "Selecciona tu provincia.");
    chk("direccion", v("direccion").length >= 10, "Indica una dirección más detallada (mín. 10 caracteres).");
    const ent = valorRadio("entrega"), pago = valorRadio("pago");
    document.getElementById("err-entrega").textContent = ent ? "" : "Selecciona un método de entrega.";
    document.getElementById("err-pago").textContent = pago ? "" : "Selecciona un método de pago.";
    if (!ent || !pago) ok = false;
    if (pago === "tarjeta") {
        chk("tarjeta", /^\d{13,19}$/.test(v("tarjeta").replace(/\s/g, "")), "Número de tarjeta inválido.");
        chk("vence", /^(0[1-9]|1[0-2])\/\d{2}$/.test(v("vence")), "Formato MM/AA.");
        chk("cvv", /^\d{3,4}$/.test(v("cvv")), "3 o 4 dígitos.");
    }
    const prov = v("provincia");
    if (ent === "express" && prov && !esMetro(prov)) { document.getElementById("err-entrega").textContent = "La entrega express solo está disponible en Panamá y Panamá Oeste."; ok = false; }
    if (ent && ent !== "retiro") chk("horario", v("horario") !== "", "Elige un horario de entrega.");
    if (document.getElementById("contactoPref").value === "Instagram") chk("instagramUser", /^@?[A-Za-z0-9._]{3,30}$/.test(v("instagramUser")), "Escribe tu usuario de Instagram, ej. @usuario.");
    return ok;
}

function configurarFormulario() {
    const form = document.getElementById("formularioCompra");
    if (!form) return;
    prellenarCliente();
    iniciarEntrega();
    dibujarResumenPedido();
    document.querySelectorAll('input[name="entrega"]').forEach(r => r.addEventListener("change", dibujarResumenPedido));
    document.querySelectorAll('input[name="pago"]').forEach(r => r.addEventListener("change", () => {
        document.getElementById("datosTarjeta").style.display = valorRadio("pago") === "tarjeta" ? "block" : "none";
    }));
    form.addEventListener("input", e => { if (e.target.classList.contains("invalido")) e.target.classList.remove("invalido"); });

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        if (!obtenerCarrito().length) {
            alert("No puede realizar una compra porque el carrito está vacío.");
            return;
        }
        if (!validarFormulario()) {
            mostrarAviso("⚠️ Revisa los campos marcados en rojo.", true);
            const primero = form.querySelector(".invalido"); if (primero) primero.scrollIntoView({ behavior: "smooth", block: "center" });
            return;
        }
        const ent = valorRadio("entrega"), pago = valorRadio("pago");
        const pedido = {
            codigo: "VEX-" + Date.now().toString().slice(-6),
            fecha: new Date().toLocaleString("es-PA"),
            cliente: document.getElementById("nombre").value.trim(),
            correo: document.getElementById("correo").value.trim(),
            direccion: document.getElementById("direccion").value.trim() + ", " + document.getElementById("provincia").value,
            entrega: infoEnvio(ent, document.getElementById("provincia").value), pago: PAGOS[pago], provincia: document.getElementById("provincia").value,
            horario: ent === "retiro" ? "" : document.getElementById("horario").value, instrucciones: ent === "retiro" ? "" : document.getElementById("instrucciones").value.trim(),
            contactoPref: document.getElementById("contactoPref").value, instagram: document.getElementById("contactoPref").value === "Instagram" ? document.getElementById("instagramUser").value.trim() : "",
            entregaEstimada: fechaEntrega(ent, document.getElementById("provincia").value), estado: "Recibido",
            items: obtenerCarrito().map(i => { const p = buscarProducto(i.id); return { nombre: p.nombre, cantidad: i.cantidad, precio: p.precio }; }),
            subtotal: calcularSubtotal(), descuento: calcularDescuento(), itbms: calcularItbms(), envio: calcularEnvio(ent), total: calcularTotal(ent)
        };
        try {
            localStorage.setItem("ultimoPedido_mpr", JSON.stringify(pedido));
            const hist = JSON.parse(localStorage.getItem("pedidos_mpr") || "[]");
            hist.push(pedido);
            localStorage.setItem("pedidos_mpr", JSON.stringify(hist));
        } catch (e) {}
        guardarCliente();
        mostrarConfirmacion(pedido);
        localStorage.removeItem("cupon_mpr");
        localStorage.removeItem("carrito_mpr");   // el pedido ya está registrado: se vacía el carrito
        actualizarContador();
    });
}

function mostrarConfirmacion(p) {
    document.getElementById("zonaCompra").style.display = "none";
    const m = document.getElementById("mensajeCompra");
    const dom = p.entrega.nombre !== "Retiro en tienda";
    m.innerHTML = `<div class="confirmacion">
        <div class="check">✓</div>
        <h2>¡Pedido confirmado!</h2>
        <p>Gracias, <strong>${p.cliente}</strong>. Tu pedido fue registrado correctamente.</p>
        <div class="codigo">${p.codigo}</div>
        <p style="color:var(--muted)">${p.fecha} · Pago: ${p.pago}</p>
        <ul>${p.items.map(i => `<li><span>${i.cantidad} × ${i.nombre}</span><b>${dinero(i.precio * i.cantidad)}</b></li>`).join("")}
            <li><span>Subtotal</span><span>${dinero(p.subtotal)}</span></li>
            ${p.descuento > 0 ? `<li><span>Descuento</span><span>− ${dinero(p.descuento)}</span></li>` : ""}
            <li><span>ITBMS (7 %)</span><span>${dinero(p.itbms)}</span></li>
            <li><span>${p.entrega.nombre}${p.provincia && dom ? " (" + p.provincia + ")" : ""}</span><span>${p.envio ? dinero(p.envio) : "Gratis"}</span></li>
            <li style="font-size:19px;color:var(--ambar)"><b>Total de la compra</b><b>${dinero(p.total)}</b></li></ul>
        <div class="entrega-resumen">
            <p>${dom ? "🚚" : "🏬"} <b>${p.entrega.nombre}</b> · Entrega estimada: <b>${p.entregaEstimada || p.entrega.dias}</b></p>
            <p>📍 ${p.direccion}</p>
            ${p.horario ? `<p>🕘 ${p.horario}</p>` : ""}
            <p>💬 Te contactaremos por <b>${p.contactoPref}</b>${p.instagram ? " (" + p.instagram + ")" : ""}</p>
        </div>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:20px">
            <button class="boton boton-wa" onclick="enviarPedidoWhatsApp()">💬 Enviar mi pedido por WhatsApp</button>
            <a class="btn-sec" href="seguimiento.html?codigo=${p.codigo}">📦 Seguir mi pedido</a>
            <button class="btn-sec" onclick="abrirComprobante()">🧾 Descargar comprobante</button></div>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:12px">
            <a class="btn-sec" href="https://www.instagram.com/variedadesexpress/" target="_blank" rel="noopener">📷 Síguenos en Instagram @variedadesexpress</a>
            <a class="boton" href="productos.html">Seguir comprando</a></div></div>`;
    pasoCompra(3);
    m.scrollIntoView({ behavior: "smooth" });
}

// ==========================================
// INICIAR FUNCIONES
// ==========================================
document.addEventListener("DOMContentLoaded", function () {
    iniciarEncabezado();
    barraEditor();
    actualizarContador();
    iniciarInicio();
    iniciarCatalogo();
    mostrarCarrito();
    configurarFormulario();
    iniciarExtras();
});


// ==========================================
// EXTRAS: temas, mini-carrito, detalle, sugerencias, comprobante...
// ==========================================
function stockDe(p) { return typeof p.stock === "number" ? p.stock : 9999; }

// ---------- TEMAS DE COLOR ----------
function aplicarTema(t) {
    if (!["express", "neon", "ejecutivo", "esmeralda"].includes(t)) t = "neon";
    document.documentElement.dataset.tema = t;
    try { localStorage.setItem("tema_vex", t); } catch (e) {}
    document.querySelectorAll(".tema-btn").forEach(b => b.classList.toggle("activo", b.dataset.tema === t));
}

// ---------- MINI-CARRITO LATERAL ----------
function crearDrawer() {
    if (document.getElementById("drawerWrap")) return;
    const d = document.createElement("div");
    d.id = "drawerWrap";
    d.innerHTML = `<div class="drawer-fondo" onclick="cerrarDrawer()"></div>
        <aside class="drawer" aria-label="Mini carrito"><div class="drawer-cab"><h3>🛒 Tu carrito</h3><button onclick="cerrarDrawer()" aria-label="Cerrar">✕</button></div>
        <div class="drawer-cuerpo" id="drawerCuerpo"></div><div class="drawer-pie" id="drawerPie"></div></aside>`;
    document.body.appendChild(d);
}
function abrirDrawer() { crearDrawer(); pintarDrawer(); requestAnimationFrame(() => document.getElementById("drawerWrap").classList.add("abierto")); }
function cerrarDrawer() { const w = document.getElementById("drawerWrap"); if (w) w.classList.remove("abierto"); }
function pintarDrawer() {
    const cuerpo = document.getElementById("drawerCuerpo"), pie = document.getElementById("drawerPie");
    if (!cuerpo) return;
    const carrito = obtenerCarrito();
    if (!carrito.length) {
        cuerpo.innerHTML = `<div style="text-align:center;padding:50px 10px"><div style="font-size:54px">🛒</div><p style="color:var(--muted)">Tu carrito está vacío.</p></div>`;
        pie.innerHTML = `<a class="boton" href="productos.html" style="width:100%">Ver productos</a>`;
        return;
    }
    cuerpo.innerHTML = carrito.map(i => {
        const p = buscarProducto(i.id);
        return `<div class="d-item"><div class="d-img">${etiquetaImagen(p)}</div>
            <div class="d-info"><a href="producto.html?id=${p.id}">${p.nombre}</a><small>${dinero(p.precio)} c/u</small>
            <div class="cantidad"><button onclick="drawerCantidad(${p.id},-1)" aria-label="Disminuir">−</button><strong>${i.cantidad}</strong><button onclick="drawerCantidad(${p.id},1)" aria-label="Aumentar">+</button></div></div>
            <div class="d-der"><b>${dinero(p.precio * i.cantidad)}</b><button class="d-x" onclick="drawerQuitar(${p.id})" aria-label="Quitar">🗑</button></div></div>`;
    }).join("");
    const sub = calcularSubtotal(), falta = ENVIO_GRATIS_DESDE - sub, pct = Math.min(100, sub / ENVIO_GRATIS_DESDE * 100), desc = calcularDescuento();
    pie.innerHTML = `<div class="envio-barra"><p>${falta > 0 ? `Te faltan <b>${dinero(falta)}</b> para la <b>entrega a domicilio gratis</b> 🚚` : "🎉 ¡Tienes <b>entrega a domicilio gratis</b>!"}</p><div class="barra"><span style="width:${pct}%"></span></div></div>
        <div class="linea"><span>Subtotal</span><span>${dinero(sub)}</span></div>
        ${desc > 0 ? `<div class="linea"><span>Descuento</span><span>− ${dinero(desc)}</span></div>` : ""}
        <div class="linea"><span>ITBMS (7 %)</span><span>${dinero(calcularItbms())}</span></div>
        <div class="linea total"><span>Total</span><span>${dinero(calcularTotal())}</span></div>
        <a class="boton" href="contacto.html" style="width:100%;margin-top:10px">Finalizar compra →</a>
        <a class="btn-sec" href="carrito.html" style="width:100%;margin-top:10px">Ver carrito completo</a>`;
}
function drawerCantidad(id, d) { cambiarCantidad(id, d); pintarDrawer(); }
function drawerQuitar(id) { guardarCarrito(obtenerCarrito().filter(i => i.id !== id)); actualizarContador(); pintarDrawer(); mostrarCarrito(); }

// ---------- ANIMACIÓN: el producto vuela al carrito ----------
function volarAlCarrito(origen) {
    try {
        const destino = document.getElementById("contadorCarrito");
        if (!origen || !destino) return;
        const r = origen.getBoundingClientRect(), d = destino.getBoundingClientRect();
        if (!r.width) return;
        const c = origen.cloneNode(); c.removeAttribute("onerror"); c.removeAttribute("loading"); c.className = "volador";
        Object.assign(c.style, { left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px" });
        document.body.appendChild(c);
        requestAnimationFrame(() => requestAnimationFrame(() => {
            c.style.transform = `translate(${d.left - r.left}px, ${d.top - r.top}px) scale(.08)`; c.style.opacity = ".35";
        }));
        setTimeout(() => c.remove(), 800);
    } catch (e) {}
}

// ---------- PÁGINA DE DETALLE ----------
let cantDetalle = 1;
function registrarVisto(id) {
    try {
        let v = JSON.parse(localStorage.getItem("vistos_mpr") || "[]").filter(x => x !== id);
        v.unshift(id); localStorage.setItem("vistos_mpr", JSON.stringify(v.slice(0, 12)));
    } catch (e) {}
}
function iniciarDetalle() {
    const cont = document.getElementById("detalle");
    if (!cont) return;
    const p = buscarProducto(new URLSearchParams(location.search).get("id"));
    if (!p) {
        cont.innerHTML = `<div class="vacio"><div class="ico">🔎</div><h3>Producto no encontrado</h3><p><a class="boton" href="productos.html">Ver la tienda</a></p></div>`;
        return;
    }
    document.title = p.nombre + " - Variedades Express";
    const c = categoriaDe(p.cat), oferta = p.antes ? Math.round((1 - p.precio / p.antes) * 100) : 0, st = stockDe(p);
    const previos = (() => { try { return JSON.parse(localStorage.getItem("vistos_mpr") || "[]"); } catch (e) { return []; } })().filter(x => x !== p.id);
    registrarVisto(p.id);
    const rel = productos.filter(x => x.id !== p.id && x.cat === p.cat).sort((a, b) => (b.sub === p.sub) - (a.sub === p.sub)).slice(0, 5);
    cont.innerHTML = `<div class="migas"><a href="index.html">Inicio</a> › <a href="productos.html">Tienda</a> › <a href="productos.html?cat=${p.cat}">${c.nombre}</a> › <a href="productos.html?cat=${p.cat}&sub=${encodeURIComponent(p.sub)}">${p.sub}</a> › ${p.nombre}</div>
        <div class="detalle-grid">
            <div class="detalle-img imagen-producto zoom" id="zoomImg" style="cursor:zoom-in">${oferta ? `<span class="etiqueta-oferta">-${oferta}%</span>` : ""}${p.etiqueta ? `<span class="etiqueta-tipo ${p.etiqueta === "Nuevo" ? "nuevo" : ""}">${p.etiqueta}</span>` : ""}${etiquetaImagen(p)}</div>
            <div class="detalle-info">
                <span class="categoria-tag">${c.nombre} › ${p.sub}</span>
                <h1>${p.nombre}</h1>
                <div class="estrellas grande"><a href="#resenas">${estrellasHtml(ratingDe(p).r)} <small>${ratingDe(p).r.toFixed(1)} de 5 · ${ratingDe(p).n} opiniones</small></a></div>
                <div class="precio grande"><strong>${dinero(p.precio)}</strong>${p.antes ? `<del>${dinero(p.antes)}</del><span class="ahorro">Ahorras ${dinero(p.antes - p.precio)}</span>` : ""}<small>+ ITBMS</small></div>
                <p class="desc-larga">${p.desc}</p>
                <ul class="ventajas"><li>🧾 Factura con ITBMS incluida</li><li>🚚 Entrega a domicilio gratis desde ${dinero(ENVIO_GRATIS_DESDE)}</li><li>🛡️ Garantía y cambios dentro de 7 días</li><li>💬 Atención personalizada por WhatsApp</li></ul>
                <p class="stock-linea ${st <= 5 ? "bajo" : ""}">${st <= 0 ? "❌ Producto agotado" : st <= 5 ? `🔥 ¡Quedan solo ${st} unidades!` : `✅ Disponible (${st} unidades)`}</p>
                <div class="compra-fila"><div class="cantidad"><button onclick="cambiarDetalle(-1)" aria-label="Menos">−</button><strong id="cantDetalle">1</strong><button onclick="cambiarDetalle(1)" aria-label="Más">+</button></div>
                    <button class="boton" ${st <= 0 ? "disabled" : ""} onclick="agregarDetalle(${p.id})">🛒 Agregar al carrito</button>
                    <button class="btn-sec" ${st <= 0 ? "disabled" : ""} onclick="comprarYa(${p.id})">⚡ Comprar ahora</button></div>
                <div class="compartir"><button class="btn-sec fav-d" data-id="${p.id}" onclick="alternarFavorito(${p.id})">${esFavorito(p.id) ? "♥ En favoritos" : "♡ Favorito"}</button>
                    <button class="btn-sec" onclick="copiarEnlace()">🔗 Copiar enlace</button>
                    <a class="btn-sec" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(p.nombre + " - " + location.href)}">💬 Compartir</a></div>
            </div></div>
        <section class="resenas" id="resenas" style="margin-top:50px"><div class="titulo-seccion"><h2>Opiniones de clientes</h2></div>
            <div class="res-grid"><div class="res-resumen"><b>${ratingDe(p).r.toFixed(1)}</b><div class="estrellas grande">${estrellasHtml(ratingDe(p).r)}</div><small>${ratingDe(p).n} opiniones</small></div>
            <form class="res-form" id="formResena" onsubmit="return enviarResena(event, ${p.id})" novalidate><h3>Escribe tu opinión</h3>
                <input type="text" id="resNombre" placeholder="Tu nombre" maxlength="40"><select id="resEstrellas"><option value="5">★★★★★ Excelente</option><option value="4">★★★★☆ Muy bueno</option><option value="3">★★★☆☆ Bueno</option><option value="2">★★☆☆☆ Regular</option><option value="1">★☆☆☆☆ Malo</option></select>
                <textarea id="resTexto" rows="3" placeholder="Cuéntanos qué te pareció el producto" maxlength="300"></textarea><span class="error" id="resErr"></span><button class="boton" type="submit">Publicar opinión</button></form></div>
            <div id="listaResenas"></div></section>
        <section style="margin-top:50px"><div class="titulo-seccion"><h2>Productos relacionados</h2><a class="ver-todo" href="productos.html?cat=${p.cat}">Ver toda la sección →</a></div><div class="productos cinco" id="relacionados"></div></section>
        ${previos.length ? `<section style="margin-top:40px"><div class="titulo-seccion"><h2>Vistos recientemente</h2></div><div class="productos cinco" id="vistosRec"></div></section>` : ""}`;
    pintar("relacionados", rel);
    pintarResenas(p.id);
    if (previos.length) pintar("vistosRec", previos.map(buscarProducto).filter(Boolean).slice(0, 5));
    const z = document.getElementById("zoomImg");
    z.addEventListener("mousemove", e => { const r = z.getBoundingClientRect(), im = z.querySelector("img"); if (im) im.style.transformOrigin = ((e.clientX - r.left) / r.width * 100) + "% " + ((e.clientY - r.top) / r.height * 100) + "%"; });
    cantDetalle = 1;
}
function cambiarDetalle(d) { cantDetalle = Math.max(1, cantDetalle + d); document.getElementById("cantDetalle").textContent = cantDetalle; }
function agregarDetalle(id) { agregarCarrito(id, cantDetalle); }
function comprarYa(id) {
    const p = buscarProducto(id), carrito = obtenerCarrito();
    if (!carrito.find(i => i.id === id)) { carrito.push({ id, cantidad: cantDetalle }); guardarCarrito(carrito); }
    location.href = "contacto.html";
}
function copiarEnlace() {
    const ok = () => mostrarAviso("🔗 Enlace copiado.");
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(location.href).then(ok, () => prompt("Copia este enlace:", location.href));
    else prompt("Copia este enlace:", location.href);
}

// ---------- SUGERENCIAS EN EL BUSCADOR ----------
function resaltar(texto, q) {
    const i = sinTildes(texto).indexOf(q);
    return i < 0 ? texto : texto.slice(0, i) + "<mark>" + texto.slice(i, i + q.length) + "</mark>" + texto.slice(i + q.length);
}
function iniciarSugerencias() {
    const inp = document.getElementById("busquedaHeader"), form = document.getElementById("busquedaGlobal");
    if (!inp || !form) return;
    const caja = document.createElement("div");
    caja.className = "sugerencias"; caja.id = "sugerencias"; form.appendChild(caja);
    let activo = -1;
    const cerrar = () => { caja.style.display = "none"; activo = -1; };
    inp.addEventListener("input", () => {
        const q = sinTildes(inp.value.trim());
        if (q.length < 2) return cerrar();
        const r = productos.map(p => {
            const n = sinTildes(p.nombre);
            return { p, s: n.startsWith(q) ? 3 : n.includes(q) ? 2 : sinTildes(p.desc + " " + p.sub + " " + categoriaDe(p.cat).nombre).includes(q) ? 1 : 0 };
        }).filter(x => x.s).sort((a, b) => b.s - a.s);
        caja.innerHTML = r.length ?
            r.slice(0, 6).map(x => `<a class="sug" href="producto.html?id=${x.p.id}"><span class="sug-img">${etiquetaImagen(x.p)}</span><span class="sug-txt"><b>${resaltar(x.p.nombre, q)}</b><small>${categoriaDe(x.p.cat).nombre} › ${x.p.sub}</small></span><span class="sug-precio">${dinero(x.p.precio)}</span></a>`).join("") +
            `<a class="sug-todos" href="productos.html?q=${encodeURIComponent(inp.value.trim())}">Ver los ${r.length} resultados →</a>` :
            `<div class="sug-vacio">Sin resultados para «${inp.value.trim()}»</div>`;
        caja.style.display = "block"; activo = -1;
    });
    inp.addEventListener("keydown", e => {
        const items = [...caja.querySelectorAll(".sug")];
        if (caja.style.display !== "block" || !items.length) return;
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            activo = (activo + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
            items.forEach((a, i) => a.classList.toggle("sel", i === activo));
        } else if (e.key === "Enter" && activo >= 0) { e.preventDefault(); location.href = items[activo].href; }
        else if (e.key === "Escape") cerrar();
    });
    document.addEventListener("click", e => { if (!form.contains(e.target)) cerrar(); });
}

// ---------- PASOS DE LA COMPRA ----------
function pasoCompra(n) {
    document.querySelectorAll("#pasos li").forEach((li, i) => { li.classList.toggle("hecho", i + 1 < n); li.classList.toggle("activo", i + 1 === n); });
}

// ---------- DATOS DEL CLIENTE RECORDADOS ----------
const CAMPOS_CLIENTE = ["nombre", "cedula", "telefono", "correo", "provincia", "direccion", "contactoPref", "instagramUser"];
function guardarCliente() {
    try {
        const c = {}; CAMPOS_CLIENTE.forEach(k => { c[k] = document.getElementById(k).value.trim(); });
        localStorage.setItem("cliente_mpr", JSON.stringify(c));
    } catch (e) {}
}
function prellenarCliente() {
    try {
        const c = JSON.parse(localStorage.getItem("cliente_mpr") || "null");
        if (!c) return;
        CAMPOS_CLIENTE.forEach(k => { const e = document.getElementById(k); if (e && c[k]) e.value = c[k]; });
        const n = document.getElementById("notaRecordado"); if (n) n.style.display = "block";
    } catch (e) {}
}
function olvidarCliente() {
    localStorage.removeItem("cliente_mpr");
    CAMPOS_CLIENTE.forEach(k => { const e = document.getElementById(k); if (e) e.value = ""; });
    document.getElementById("notaRecordado").style.display = "none";
}

// ---------- COMPROBANTE IMPRIMIBLE / PDF ----------
function abrirComprobante(ref) {
    let p = null;
    try {
        const hist = JSON.parse(localStorage.getItem("pedidos_mpr") || "[]");
        if (typeof ref === "string") p = hist.find(x => x.codigo === ref);
        else if (ref && typeof ref === "object") p = ref;
        else p = JSON.parse(localStorage.getItem("ultimoPedido_mpr") || "null");
    } catch (e) {}
    if (!p) { mostrarAviso("No se encontró el pedido.", true); return; }
    const logo = new URL("imagenes/logo.png", location.href).href;
    const filas = p.items.map(i => `<tr><td>${i.nombre}</td><td class="c">${i.cantidad}</td><td class="d">${dinero(i.precio)}</td><td class="d">${dinero(i.precio * i.cantidad)}</td></tr>`).join("");
    const w = window.open("", "_blank");
    if (!w) { alert("Permite las ventanas emergentes para ver el comprobante."); return; }
    w.document.write(`<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><title>Comprobante ${p.codigo}</title><style>
        *{box-sizing:border-box}body{font-family:"Segoe UI",Arial,sans-serif;color:#1b2140;margin:0;padding:30px;background:#eef0f7}
        .hoja{max-width:780px;margin:auto;background:#fff;padding:40px;border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,.12)}
        .cab{display:flex;justify-content:space-between;align-items:center;border-bottom:3px solid #6a35b8;padding-bottom:18px;margin-bottom:22px}
        .cab img{width:70px;height:70px}.marca{display:flex;align-items:center;gap:14px}.marca h1{font-size:20px;margin:0}.marca small{color:#6b7394}
        .cod{text-align:right}.cod b{display:block;font-size:22px;color:#7c5cff}.cod span{color:#6b7394;font-size:13px}
        .datos{display:grid;grid-template-columns:1fr 1fr;gap:6px 30px;font-size:14px;margin-bottom:22px}.datos p{margin:0}.datos b{color:#6b7394;font-weight:600}
        table{width:100%;border-collapse:collapse;font-size:14px}th{background:#f1f2fa;text-align:left;padding:10px;font-size:12px;text-transform:uppercase;letter-spacing:.5px;color:#6b7394}
        td{padding:10px;border-bottom:1px solid #e6e8f3}.c{text-align:center}.d{text-align:right}
        .tot{margin-left:auto;width:290px;margin-top:18px;font-size:14px}.tot div{display:flex;justify-content:space-between;padding:5px 0}
        .tot .g{border-top:2px solid #1b2140;margin-top:6px;padding-top:10px;font-size:19px;font-weight:800}
        .pie{margin-top:34px;text-align:center;color:#6b7394;font-size:12.5px;border-top:1px dashed #cfd3e6;padding-top:14px}
        .barra{max-width:780px;margin:0 auto 14px;text-align:right}.barra button{background:#6a35b8;color:#fff;border:0;padding:11px 22px;border-radius:30px;font-weight:700;cursor:pointer;font-size:15px}
        @media print{body{background:#fff;padding:0}.hoja{box-shadow:none;border-radius:0}.barra{display:none}}</style></head><body>
        <div class="barra"><button onclick="window.print()">🖨️ Imprimir / Guardar como PDF</button></div>
        <div class="hoja"><div class="cab"><div class="marca"><img src="${logo}" alt=""><div><h1>Variedades Express</h1><small>VEX · Todo en un solo lugar</small></div></div>
            <div class="cod"><b>${p.codigo}</b><span>Comprobante de compra<br>${p.fecha}</span></div></div>
        <div class="datos"><p><b>Cliente:</b> ${p.cliente}</p><p><b>Correo:</b> ${p.correo}</p><p><b>Entrega:</b> ${p.entrega.nombre} (${p.entrega.dias})</p><p><b>Pago:</b> ${p.pago}</p><p style="grid-column:1/-1"><b>Dirección:</b> ${p.direccion}</p>
        <p><b>Entrega estimada:</b> ${p.entregaEstimada || p.entrega.dias}</p>${p.horario ? `<p><b>Horario:</b> ${p.horario}</p>` : ""}<p><b>Contacto:</b> ${p.contactoPref || "WhatsApp"}${p.instagram ? " (" + p.instagram + ")" : ""}</p>${p.instrucciones ? `<p style="grid-column:1/-1"><b>Instrucciones:</b> ${p.instrucciones}</p>` : ""}</div>
        <table><thead><tr><th>Producto</th><th class="c">Cant.</th><th class="d">Precio</th><th class="d">Total</th></tr></thead><tbody>${filas}</tbody></table>
        <div class="tot"><div><span>Subtotal</span><span>${dinero(p.subtotal)}</span></div>${p.descuento > 0 ? `<div><span>Descuento</span><span>− ${dinero(p.descuento)}</span></div>` : ""}
            <div><span>ITBMS (7 %)</span><span>${dinero(p.itbms)}</span></div><div><span>${p.entrega.nombre}</span><span>${p.envio ? dinero(p.envio) : "Gratis"}</span></div>
            <div class="g"><span>TOTAL</span><span>${dinero(p.total)}</span></div></div>
        <div class="pie">¡Gracias por tu compra! · info@variedadesexpress.com · WhatsApp 6000-1234<br>Lun a Vie 8:00 am - 6:00 pm · Sáb 8:00 am - 1:00 pm</div></div></body></html>`);
    w.document.close();
}

// ---------- BOTONES FLOTANTES ----------
function crearFlotantes() {
    if (document.getElementById("wa")) return;
    const wa = document.createElement("a");
    wa.id = "wa"; wa.className = "wa"; wa.target = "_blank"; wa.rel = "noopener"; wa.setAttribute("aria-label", "Escríbenos por WhatsApp");
    wa.href = "https://wa.me/50760001234?text=" + encodeURIComponent("Hola, quiero información sobre sus productos 🛍️");
    wa.innerHTML = `<svg viewBox="0 0 32 32" width="32" height="32" fill="#fff"><path d="M16.04 3C8.86 3 3.04 8.8 3.04 15.96c0 2.29.6 4.52 1.74 6.49L3 29l6.7-1.75a12.9 12.9 0 0 0 6.34 1.62h.01c7.17 0 13-5.8 13-12.96 0-3.46-1.35-6.71-3.8-9.16A12.9 12.9 0 0 0 16.04 3zm0 23.7h-.01a10.7 10.7 0 0 1-5.45-1.49l-.39-.23-3.98 1.04 1.06-3.88-.25-.4a10.65 10.65 0 0 1-1.64-5.7c0-5.9 4.8-10.7 10.7-10.7 2.86 0 5.54 1.11 7.56 3.14a10.62 10.62 0 0 1 3.13 7.57c0 5.9-4.8 10.65-10.73 10.65zm5.87-8c-.32-.16-1.9-.94-2.2-1.05-.3-.11-.51-.16-.73.16-.21.32-.83 1.05-1.02 1.26-.19.21-.37.24-.7.08-.32-.16-1.36-.5-2.59-1.6-.96-.85-1.6-1.9-1.79-2.22-.19-.32-.02-.5.14-.66.15-.14.32-.37.48-.56.16-.19.21-.32.32-.54.1-.21.05-.4-.03-.56-.08-.16-.73-1.76-1-2.4-.26-.63-.53-.54-.73-.55l-.62-.01c-.21 0-.56.08-.85.4-.29.32-1.12 1.1-1.12 2.68s1.15 3.11 1.31 3.32c.16.21 2.27 3.46 5.5 4.85.77.33 1.37.53 1.84.68.77.24 1.47.21 2.03.13.62-.09 1.9-.78 2.17-1.53.27-.75.27-1.4.19-1.53-.08-.13-.3-.21-.62-.37z"/></svg>`;
    document.body.appendChild(wa);
    const ig = document.createElement("a");
    ig.className = "ig-flot"; ig.target = "_blank"; ig.rel = "noopener"; ig.setAttribute("aria-label", "Síguenos en Instagram");
    ig.href = "https://www.instagram.com/variedadesexpress/";
    ig.innerHTML = '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="#fff" stroke="none"/></svg>';
    document.body.appendChild(ig);
    const s = document.createElement("button");
    s.id = "subir"; s.className = "subir"; s.setAttribute("aria-label", "Volver arriba"); s.textContent = "↑";
    s.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
    document.body.appendChild(s);
    window.addEventListener("scroll", () => s.classList.toggle("ver", window.scrollY > 600), { passive: true });
}

function iniciarExtras() {
    aplicarTema(document.documentElement.dataset.tema);
    crearFlotantes();
    iniciarSugerencias();
    iniciarDetalle();
    iniciarSeguimiento();
    if (document.getElementById("pasos")) pasoCompra(document.getElementById("carritoContenido") ? 1 : 2);
    document.addEventListener("keydown", e => { if (e.key === "Escape") cerrarDrawer(); });
}


// ==========================================
// ENTREGA A DOMICILIO (tarifas por provincia)
// ==========================================
function iniciarEntrega() {
    const tab = document.getElementById("tablaTarifas");
    if (tab) tab.innerHTML = `<table class="tabla-tarifas"><thead><tr><th>Provincia</th><th>Entrega a domicilio</th><th>Express</th><th>Tiempo</th></tr></thead><tbody>${Object.keys(TARIFAS).map(p =>
        `<tr><td>${p}</td><td>${dinero(TARIFAS[p])}${esMetro(p) ? " <small>(gratis desde " + dinero(ENVIO_GRATIS_DESDE) + ")</small>" : ""}</td><td>${esMetro(p) ? dinero(TARIFAS[p] + RECARGO_EXPRESS) : "No disponible"}</td><td>${esMetro(p) ? "24 a 48 h" : "3 a 5 días"}</td></tr>`).join("")}</tbody></table>`;
    const prov = document.getElementById("provincia");
    if (prov) prov.addEventListener("change", actualizarCostosEntrega);
    document.querySelectorAll('input[name="entrega"]').forEach(r => r.addEventListener("change", () => {
        const d = document.getElementById("datosEntrega"), v = valorRadio("entrega");
        if (d) d.style.display = v && v !== "retiro" ? "grid" : "none";
    }));
    const pref = document.getElementById("contactoPref");
    if (pref) {
        const mostrar = () => { document.getElementById("igWrap").style.display = pref.value === "Instagram" ? "block" : "none"; };
        pref.addEventListener("change", mostrar); mostrar();
    }
    actualizarCostosEntrega();
}
function actualizarCostosEntrega() {
    const p = provinciaActual(), e = infoEnvio("estandar", p), x = infoEnvio("express", p);
    const gratis = p && esMetro(p) && calcularSubtotal() >= ENVIO_GRATIS_DESDE;
    const s = document.getElementById("costoEstandar");
    if (s) s.innerHTML = (p ? "" : "Desde ") + (gratis ? "<b>Gratis</b>" : dinero(e.costo)) + " · " + e.dias;
    const xe = document.getElementById("costoExpress"), rx = document.getElementById("radioExpress");
    if (xe) {
        if (p && !esMetro(p)) { xe.textContent = "Solo Panamá y Panamá Oeste"; if (rx) { rx.disabled = true; rx.checked = false; } }
        else { xe.textContent = (p ? "" : "Desde ") + dinero(x.costo) + " · mismo día"; if (rx) rx.disabled = false; }
    }
    dibujarResumenPedido();
}
function enviarPedidoWhatsApp() {
    let p = null;
    try { p = JSON.parse(localStorage.getItem("ultimoPedido_mpr") || "null"); } catch (e) {}
    if (!p) return;
    const t = "Hola Variedades Express 👋, acabo de hacer el pedido *" + p.codigo + "*:\n" + p.items.map(i => "• " + i.cantidad + " x " + i.nombre).join("\n") +
        "\nTotal: " + dinero(p.total) + "\nEntrega: " + p.entrega.nombre + (p.provincia ? " (" + p.provincia + ")" : "") + "\nA nombre de: " + p.cliente;
    window.open("https://wa.me/50760001234?text=" + encodeURIComponent(t), "_blank");
}

// ==========================================
// SEGUIMIENTO DE PEDIDOS
// ==========================================
const FLUJO_DOMICILIO = ["Recibido", "Preparando", "En camino", "Entregado"];
const FLUJO_RETIRO = ["Recibido", "Preparando", "Listo para retirar", "Retirado"];
function flujoDe(p) { return p.entrega && p.entrega.nombre === "Retiro en tienda" ? FLUJO_RETIRO : FLUJO_DOMICILIO; }
function iniciarSeguimiento() {
    if (!document.getElementById("segResultado")) return;
    const q = new URLSearchParams(location.search).get("codigo");
    if (q) { document.getElementById("segCodigo").value = q; mostrarSeguimiento(q); }
}
function buscarPedido(e) { e.preventDefault(); mostrarSeguimiento(document.getElementById("segCodigo").value); return false; }
function mostrarSeguimiento(cod) {
    cod = cod.trim().toUpperCase();
    if (/^\d{4,}$/.test(cod)) cod = "VEX-" + cod;
    let hist = [];
    try { hist = JSON.parse(localStorage.getItem("pedidos_mpr") || "[]"); } catch (e) {}
    const p = hist.find(x => x.codigo.toUpperCase() === cod), c = document.getElementById("segResultado");
    if (!p) {
        c.innerHTML = `<div class="vacio"><div class="ico">🔎</div><h3>No encontramos ese pedido</h3><p>Revisa el código (por ejemplo <b>VEX-123456</b>). Aquí aparecen los pedidos hechos desde este navegador.</p></div>`;
        return;
    }
    const flujo = flujoDe(p), idx = Math.max(0, flujo.indexOf(p.estado || "Recibido")), iconos = ["📝", "📦", "🚚", "✅"];
    c.innerHTML = `<div class="seg-card">
        <div class="seg-cab"><div><small>Pedido</small><h2>${p.codigo}</h2></div><div><small>Fecha</small><b>${p.fecha}</b></div><div><small>Total</small><b>${dinero(p.total)}</b></div></div>
        <ol class="seg-linea">${flujo.map((e, i) => `<li class="${i < idx ? "hecho" : ""}${i === idx ? " activo" : ""}"><span>${iconos[i]}</span><b>${e}</b></li>`).join("")}</ol>
        <div class="seg-datos"><p>🚚 <b>${p.entrega.nombre}</b> · Entrega estimada: <b>${p.entregaEstimada || p.entrega.dias}</b></p><p>📍 ${p.direccion}</p>
            ${p.horario ? `<p>🕘 ${p.horario}</p>` : ""}<p>💬 Contacto preferido: ${p.contactoPref || "WhatsApp"}${p.instagram ? " (" + p.instagram + ")" : ""}</p></div>
        <ul class="seg-items">${p.items.map(i => `<li><span>${i.cantidad} × ${i.nombre}</span><b>${dinero(i.precio * i.cantidad)}</b></li>`).join("")}</ul>
        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px"><button class="btn-sec" onclick="abrirComprobante('${p.codigo}')">🧾 Ver comprobante</button>
        <a class="btn-sec" target="_blank" rel="noopener" href="https://wa.me/50760001234?text=${encodeURIComponent("Hola, consulto por mi pedido " + p.codigo)}">💬 Consultar por WhatsApp</a></div></div>`;
}

// ==========================================
// CALIFICACIONES Y OPINIONES
// ==========================================
function leerResenas(id) { try { const o = JSON.parse(localStorage.getItem("resenas_vex") || "{}"); return o[id] || []; } catch (e) { return []; } }
function ratingDe(p) {
    const r = Math.round((3.9 + ((p.id * 7) % 12) / 10) * 10) / 10, n = 5 + (p.id * 13) % 90, rs = leerResenas(p.id);
    if (!rs.length) return { r, n };
    const nn = n + rs.length;
    return { r: Math.round((r * n + rs.reduce((t, x) => t + x.estrellas, 0)) / nn * 10) / 10, n: nn };
}
function estrellasHtml(r) { const f = Math.round(r); return "★".repeat(f) + "☆".repeat(5 - f); }
function pintarResenas(id) {
    const c = document.getElementById("listaResenas");
    if (!c) return;
    const rs = leerResenas(id).slice().reverse();
    c.innerHTML = rs.length ? rs.map(x => `<div class="resena"><div class="estrellas">${estrellasHtml(x.estrellas)}</div><b>${x.nombre}</b> <small>${x.fecha}</small><p>${x.texto}</p></div>`).join("") :
        `<p style="color:var(--muted);margin-top:16px">Todavía no hay opiniones escritas. ¡Sé el primero en opinar!</p>`;
}
function enviarResena(e, id) {
    e.preventDefault();
    const n = document.getElementById("resNombre").value.trim(), t = document.getElementById("resTexto").value.trim(), err = document.getElementById("resErr");
    if (n.length < 2) { err.textContent = "Escribe tu nombre."; return false; }
    if (t.length < 5) { err.textContent = "Cuéntanos un poco más (mín. 5 caracteres)."; return false; }
    try {
        const o = JSON.parse(localStorage.getItem("resenas_vex") || "{}");
        (o[id] = o[id] || []).push({ nombre: n.replace(/</g, "&lt;"), texto: t.replace(/</g, "&lt;"), estrellas: Number(document.getElementById("resEstrellas").value), fecha: new Date().toLocaleDateString("es-PA") });
        localStorage.setItem("resenas_vex", JSON.stringify(o));
    } catch (x) {}
    mostrarAviso("⭐ ¡Gracias por tu opinión!");
    iniciarDetalle();
    return false;
}

// ==========================================
// SUSCRIPCIÓN (cupón de bienvenida)
// ==========================================
function suscribir(e) {
    e.preventDefault();
    const i = document.getElementById("newsCorreo"), m = document.getElementById("newsMsg"), v = i.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) { m.style.color = "var(--rojo)"; m.textContent = "Escribe un correo válido."; return false; }
    try { const s = JSON.parse(localStorage.getItem("suscriptores_vex") || "[]"); if (!s.includes(v)) s.push(v); localStorage.setItem("suscriptores_vex", JSON.stringify(s)); } catch (x) {}
    m.style.color = "var(--verde)"; m.innerHTML = "✅ ¡Gracias por unirte! Usa el cupón <b>VEX10</b> en tu carrito."; i.value = "";
    return false;
}
