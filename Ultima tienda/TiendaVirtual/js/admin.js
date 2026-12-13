// ==========================================
// MODO EDITOR (solo para el dueño)
// Contraseña: cámbiala aquí si algún día lo necesitas.
// ==========================================
function claveAdmin() { try { return localStorage.getItem("clave_admin_mpr") || "123"; } catch (e) { return "123"; } }
let pestana = "productos", filtroAdmin = "";

function guardarEdiciones(e) { localStorage.setItem("ediciones_mpr", JSON.stringify(e)); }
function pedidosGuardados() { try { return JSON.parse(localStorage.getItem("pedidos_mpr") || "[]"); } catch (e) { return []; } }
function esNuevo(id) { return !PRODUCTOS_BASE.some(p => p.id === id); }

function iniciarAdmin() {
    const cont = document.getElementById("admin");
    if (!cont) return;
    if (!esAdmin()) {
        cont.innerHTML = `<div class="login-admin"><div class="ico">🔒</div><h1>Modo editor</h1>
            <p style="color:var(--muted);margin-bottom:18px">Acceso exclusivo del dueño de la tienda.</p>
            <input type="password" id="claveAdmin" placeholder="Contraseña" onkeydown="if(event.key==='Enter')entrarAdmin()">
            <span class="error" id="errClave"></span>
            <button class="boton" style="width:100%;margin-top:14px" onclick="entrarAdmin()">Entrar</button></div>`;
        return;
    }
    dibujarPanel();
}
function entrarAdmin() {
    if (document.getElementById("claveAdmin").value === claveAdmin()) {
        sessionStorage.setItem("admin_mpr", "1");
        location.reload();
    } else {
        document.getElementById("errClave").textContent = "Contraseña incorrecta.";
        document.getElementById("claveAdmin").classList.add("invalido");
    }
}
function salirAdmin() { sessionStorage.removeItem("admin_mpr"); location.reload(); }

function dibujarPanel() {
    const ped = pedidosGuardados();
    const ventas = ped.reduce((t, p) => t + p.total, 0);
    document.getElementById("admin").innerHTML = `
        <div class="titulo-seccion"><h1 style="margin:0">🛠 Panel del dueño</h1><button class="boton-danger" onclick="salirAdmin()">Cerrar sesión</button></div>
        <div class="cifras" style="margin-bottom:26px">
            <div><b>${productos.length}</b><span>Productos</span></div>
            <div><b>${ped.length}</b><span>Pedidos</span></div>
            <div><b style="font-size:32px">${dinero(ventas)}</b><span>Ventas totales</span></div>
            <div><b style="font-size:32px">${ped.length ? dinero(ventas / ped.length) : dinero(0)}</b><span>Pedido promedio</span></div>
        </div>
        <div class="filtros" style="margin-bottom:22px">
            ${["productos", "pedidos", "cupones", "banners", "ajustes"].map(t => `<button class="${pestana === t ? "activo" : ""}" onclick="pestana='${t}';dibujarPanel()">${{ productos: "📦 Productos", pedidos: "🧾 Pedidos", cupones: "🎟 Cupones", banners: "🖼 Banners", ajustes: "⚙ Ajustes" }[t]}</button>`).join("")}
        </div>
        <div id="pestanaCuerpo"></div>`;
    ({ productos: pestanaProductos, pedidos: pestanaPedidos, cupones: pestanaCupones, banners: pestanaBanners, ajustes: pestanaAjustes })[pestana]();
}

/* ---------- PRODUCTOS ---------- */
function pestanaProductos() {
    const q = sinTildes(filtroAdmin);
    const lista = productos.filter(p => !q || sinTildes(p.nombre + categoriaDe(p.cat).nombre).includes(q));
    document.getElementById("pestanaCuerpo").innerHTML = `
        <div style="display:flex;gap:12px;flex-wrap:wrap;margin-bottom:16px">
            <input class="buscar-admin" placeholder="Buscar producto..." value="${filtroAdmin}" oninput="filtroAdmin=this.value;pestanaProductos();this.focus()">
            <button class="boton" onclick="editarProducto(null)">＋ Nuevo producto</button></div>
        <div class="tabla-wrap"><table class="tabla-admin"><thead><tr><th></th><th>Producto</th><th>Categoría</th><th>Precio</th><th>Oferta</th><th>Stock</th><th>Dest.</th><th></th></tr></thead><tbody>
        ${lista.map(p => `<tr><td><img src="${rutaImagen(p)}" alt="" onerror="this.style.visibility='hidden'"></td>
            <td><b>${p.nombre}</b><br><small>${p.sub || ""}</small></td><td>${categoriaDe(p.cat).nombre}</td>
            <td>${dinero(p.precio)}</td><td>${p.antes ? "antes " + dinero(p.antes) : "—"}</td><td>${typeof p.stock === "number" ? (p.stock <= 0 ? '<b style="color:var(--rojo)">Agotado</b>' : p.stock <= 5 ? '<b style="color:#ff9a6c">' + p.stock + "</b>" : p.stock) : "—"}</td><td>${p.destacado ? "⭐" : ""}</td>
            <td class="acciones"><button class="btn-sec" onclick="editarProducto(${p.id})">Editar</button><button class="boton-danger" onclick="borrarProducto(${p.id})">Borrar</button></td></tr>`).join("") || `<tr><td colspan="8" style="text-align:center;padding:30px">Sin resultados</td></tr>`}
        </tbody></table></div>
        <p style="color:var(--muted);font-size:13px;margin-top:12px">Los cambios se guardan en este navegador y se ven al instante en la tienda.</p>`;
}

let imgSubida = "";
function editarProducto(id) {
    const p = id ? buscarProducto(id) : { id: 0, cat: CATEGORIAS[0].id, sub: "", nombre: "", desc: "", precio: 0, antes: 0, destacado: false, img: "", stock: 20, etiqueta: "" };
    imgSubida = "";
    cerrarVista();
    const m = document.createElement("div");
    m.id = "vista"; m.className = "modal";
    m.addEventListener("click", e => { if (e.target === m) cerrarVista(); });
    const subs = [...new Set(productos.map(x => x.sub))];
    m.innerHTML = `<div class="modal-caja form-admin"><button class="cerrar" onclick="cerrarVista()">✕</button>
        <h2>${id ? "Editar producto" : "Nuevo producto"}</h2>
        <div class="campos">
            <div class="completo"><label>Nombre</label><input id="e_nombre" value="${p.nombre.replace(/"/g, "&quot;")}"></div>
            <div class="completo"><label>Descripción</label><textarea id="e_desc" rows="2">${p.desc}</textarea></div>
            <div><label>Categoría</label><select id="e_cat">${CATEGORIAS.map(c => `<option value="${c.id}" ${c.id === p.cat ? "selected" : ""}>${c.nombre}</option>`).join("")}</select></div>
            <div><label>Subcategoría</label><input id="e_sub" list="listaSubs" value="${p.sub || ""}"><datalist id="listaSubs">${subs.map(s => `<option value="${s}">`).join("")}</datalist></div>
            <div><label>Precio (B/.)</label><input id="e_precio" type="number" step="0.01" min="0" value="${p.precio}"></div>
            <div><label>Precio anterior (oferta, opcional)</label><input id="e_antes" type="number" step="0.01" min="0" value="${p.antes || ""}"></div>
            <div><label>Stock (unidades)</label><input id="e_stock" type="number" min="0" step="1" value="${typeof p.stock === "number" ? p.stock : 20}"></div>
            <div><label>Etiqueta</label><select id="e_etq">${["", "Nuevo", "Más vendido"].map(o => `<option value="${o}" ${o === (p.etiqueta || "") ? "selected" : ""}>${o || "Sin etiqueta"}</option>`).join("")}</select></div>
            <div class="completo"><label style="display:flex;gap:8px;align-items:center;margin:14px 0 0"><input type="checkbox" id="e_dest" style="width:auto" ${p.destacado ? "checked" : ""}> Mostrar como destacado en el inicio</label></div>
            <div class="completo"><label>Imagen: ruta o URL</label><input id="e_img" placeholder="imagenes/producto1.jpg  o  https://..." value="${(p.img || "").startsWith("data:") ? "" : (p.img || "")}"></div>
            <div class="completo"><label>…o sube una foto desde tu computadora</label><input type="file" id="e_file" accept="image/*" onchange="leerFoto(this)"></div>
            <div class="completo"><div class="prev-admin"><img id="e_prev" src="${p.id ? rutaImagen(p) : ""}" alt="" onerror="this.style.visibility='hidden'" onload="this.style.visibility='visible'"></div></div>
        </div>
        <span class="error" id="e_err"></span>
        <button class="boton" style="width:100%;margin-top:16px" onclick="guardarProducto(${p.id})">💾 Guardar</button></div>`;
    document.body.appendChild(m);
    document.body.style.overflow = "hidden";
}
function leerFoto(inp) {
    const f = inp.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => {
        const im = new Image();
        im.onload = () => {
            const k = Math.min(1, 800 / Math.max(im.width, im.height)), c = document.createElement("canvas");
            c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
            const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height);
            imgSubida = c.toDataURL("image/jpeg", 0.85);
            document.getElementById("e_prev").src = imgSubida;
        };
        im.src = r.result;
    };
    r.readAsDataURL(f);
}
function guardarProducto(id) {
    const v = x => document.getElementById(x).value.trim();
    const nombre = v("e_nombre"), precio = parseFloat(v("e_precio"));
    const err = document.getElementById("e_err");
    if (nombre.length < 3) { err.textContent = "Escribe el nombre del producto."; return; }
    if (!(precio > 0)) { err.textContent = "El precio debe ser mayor que 0."; return; }
    const antes = parseFloat(v("e_antes")) || 0;
    if (antes && antes <= precio) { err.textContent = "El precio anterior debe ser mayor que el precio actual."; return; }
    const datos = { nombre, desc: v("e_desc"), cat: v("e_cat"), sub: v("e_sub") || "General", precio, antes, destacado: document.getElementById("e_dest").checked, stock: Math.max(0, parseInt(v("e_stock")) || 0), etiqueta: v("e_etq"), img: imgSubida || v("e_img") };
    const e = leerEdiciones();
    try {
        if (!id) {
            const nid = Math.max(0, ...productos.map(p => p.id), ...PRODUCTOS_BASE.map(p => p.id)) + 1;
            if (!datos.img) datos.img = "imagenes/producto" + nid + ".jpg";
            e.nuevos.push({ id: nid, ...datos });
        } else if (esNuevo(id)) {
            Object.assign(e.nuevos.find(n => n.id === id), datos);
        } else {
            const base = PRODUCTOS_BASE.find(p => p.id === id), dif = {};
            Object.keys(datos).forEach(k => { if (datos[k] !== base[k]) dif[k] = datos[k]; });
            if (Object.keys(dif).length) e.cambios[id] = dif; else delete e.cambios[id];
        }
        guardarEdiciones(e);
    } catch (x) { err.textContent = "No hay espacio para guardar la foto. Usa una más pequeña o una ruta/URL."; return; }
    location.reload();
}
function borrarProducto(id) {
    const p = buscarProducto(id);
    if (!confirm("¿Borrar «" + p.nombre + "» de la tienda?")) return;
    const e = leerEdiciones();
    if (esNuevo(id)) e.nuevos = e.nuevos.filter(n => n.id !== id);
    else { e.borrados.push(id); delete e.cambios[id]; }
    guardarEdiciones(e);
    location.reload();
}

/* ---------- PEDIDOS ---------- */
function pestanaPedidos() {
    const ped = pedidosGuardados().slice().reverse();
    document.getElementById("pestanaCuerpo").innerHTML = ped.length ? `
        <div style="display:flex;gap:12px;flex-wrap:wrap;margin-bottom:16px"><button class="boton" onclick="exportarCSV()">📊 Exportar a Excel (CSV)</button>
        <button class="boton-danger" onclick="if(confirm('¿Borrar todo el historial de pedidos?')){localStorage.removeItem('pedidos_mpr');dibujarPanel()}">Vaciar historial</button></div>
        ${ped.map(p => `<details class="pedido-adm"><summary><b>${p.codigo}</b> · ${p.cliente} · <span style="color:var(--ambar)">${dinero(p.total)}</span> <small>${p.fecha}</small></summary>
            <div class="det"><p>✉️ ${p.correo} · 📍 ${p.direccion}</p><p>🚚 ${p.entrega.nombre}${p.provincia ? " (" + p.provincia + ")" : ""} · 💳 ${p.pago}</p>
            <p>🗓️ Entrega estimada: ${p.entregaEstimada || p.entrega.dias}${p.horario ? " · 🕘 " + p.horario : ""} · 💬 Contacto: ${p.contactoPref || "WhatsApp"}${p.instagram ? " (" + p.instagram + ")" : ""}</p>${p.instrucciones ? `<p>📝 ${p.instrucciones}</p>` : ""}
            <p style="margin-top:8px"><b>Estado del pedido:</b> <select onchange="cambiarEstado('${p.codigo}', this.value)" style="background:var(--panel);color:var(--texto);border:1px solid var(--borde);border-radius:10px;padding:6px 10px">${flujoDe(p).map(e => `<option ${e === (p.estado || "Recibido") ? "selected" : ""}>${e}</option>`).join("")}</select></p>
            <ul>${p.items.map(i => `<li>${i.cantidad} × ${i.nombre} <b>${dinero(i.precio * i.cantidad)}</b></li>`).join("")}</ul>
            <p>Subtotal ${dinero(p.subtotal)} · ${p.descuento ? "Descuento −" + dinero(p.descuento) + " · " : ""}ITBMS ${dinero(p.itbms)} · Entrega ${p.envio ? dinero(p.envio) : "Gratis"}</p>
            <button class="btn-sec" style="margin-top:8px" onclick="abrirComprobante('${p.codigo}')">🧾 Ver comprobante</button></div></details>`).join("")}` :
        `<div class="vacio"><div class="ico">🧾</div><h3>Aún no hay pedidos</h3><p>Cuando un cliente confirme una compra aparecerá aquí.</p></div>`;
}
function cambiarEstado(cod, estado) {
    const h = pedidosGuardados(), p = h.find(x => x.codigo === cod);
    if (!p) return;
    p.estado = estado;
    localStorage.setItem("pedidos_mpr", JSON.stringify(h));
    mostrarAviso("📦 Pedido " + cod + ": " + estado);
}
function exportarCSV() {
    const ped = pedidosGuardados();
    if (!ped.length) { alert("No hay pedidos para exportar."); return; }
    const filas = [["Código", "Fecha", "Cliente", "Correo", "Dirección", "Entrega", "Pago", "Productos", "Subtotal", "Descuento", "ITBMS", "Envío", "Total", "Estado", "Entrega estimada", "Horario", "Contacto"]];
    ped.forEach(p => filas.push([p.codigo, p.fecha, p.cliente, p.correo, p.direccion, p.entrega.nombre, p.pago, p.items.map(i => i.cantidad + "x " + i.nombre).join(" | "),
        p.subtotal.toFixed(2), (p.descuento || 0).toFixed(2), p.itbms.toFixed(2), p.envio.toFixed(2), p.total.toFixed(2), p.estado || "Recibido", p.entregaEstimada || "", p.horario || "", (p.contactoPref || "WhatsApp") + (p.instagram ? " " + p.instagram : "")]));
    const csv = "\ufeff" + filas.map(f => f.map(c => '"' + String(c).replace(/"/g, '""') + '"').join(";")).join("\n");
    const l = document.createElement("a");
    l.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    l.download = "pedidos-variedades-express.csv"; l.click();
}

/* ---------- CUPONES ---------- */
function pestanaCupones() {
    let propios = {};
    try { propios = JSON.parse(localStorage.getItem("cupones_mpr") || "{}"); } catch (e) {}
    document.getElementById("pestanaCuerpo").innerHTML = `
        <div class="tabla-wrap" style="margin-bottom:22px"><table class="tabla-admin" style="min-width:480px"><thead><tr><th>Código</th><th>Beneficio</th><th>Origen</th><th></th></tr></thead><tbody>
        ${Object.keys(CUPONES).map(c => `<tr><td><b>${c}</b></td><td>${CUPONES[c].txt}</td><td>${propios[c] ? "Creado por ti" : "Incluido"}</td>
            <td class="acciones">${propios[c] ? `<button class="boton-danger" onclick="borrarCupon('${c}')">Borrar</button>` : ""}</td></tr>`).join("")}</tbody></table></div>
        <div class="resumen" style="position:static;max-width:520px"><h2>Crear cupón nuevo</h2>
            <div class="form-admin"><label>Código (letras y números)</label><input id="c_cod" placeholder="Ej. VERANO15" style="text-transform:uppercase">
            <label>Tipo</label><select id="c_tipo" onchange="document.getElementById('c_valw').style.display=this.value==='envio'?'none':'block'"><option value="pct">Porcentaje de descuento (%)</option><option value="monto">Monto fijo (B/.)</option><option value="envio">Entrega gratis</option></select>
            <div id="c_valw"><label>Valor</label><input id="c_val" type="number" min="1" step="0.01" placeholder="Ej. 15"></div>
            <span class="error" id="c_err"></span><button class="boton" style="width:100%;margin-top:14px" onclick="guardarCupon()">Crear cupón</button></div></div>`;
}
function guardarCupon() {
    const cod = document.getElementById("c_cod").value.trim().toUpperCase(), tipo = document.getElementById("c_tipo").value, val = parseFloat(document.getElementById("c_val").value);
    const err = document.getElementById("c_err");
    if (!/^[A-Z0-9]{3,15}$/.test(cod)) { err.textContent = "El código debe tener de 3 a 15 letras o números."; return; }
    if (CUPONES[cod]) { err.textContent = "Ese código ya existe."; return; }
    let c;
    if (tipo === "envio") c = { tipo: "envio", txt: "entrega gratis" };
    else if (!(val > 0)) { err.textContent = "Escribe un valor mayor que 0."; return; }
    else if (tipo === "pct") { if (val > 90) { err.textContent = "El porcentaje máximo es 90."; return; } c = { tipo: "pct", valor: val / 100, txt: val + " % de descuento en tu compra" }; }
    else c = { tipo: "monto", valor: val, txt: "B/. " + val.toFixed(2) + " de descuento en tu compra" };
    let propios = {};
    try { propios = JSON.parse(localStorage.getItem("cupones_mpr") || "{}"); } catch (e) {}
    propios[cod] = c; localStorage.setItem("cupones_mpr", JSON.stringify(propios)); CUPONES[cod] = c;
    pestanaCupones();
}
function borrarCupon(cod) {
    if (!confirm("¿Borrar el cupón " + cod + "?")) return;
    let propios = {};
    try { propios = JSON.parse(localStorage.getItem("cupones_mpr") || "{}"); } catch (e) {}
    delete propios[cod]; delete CUPONES[cod]; localStorage.setItem("cupones_mpr", JSON.stringify(propios));
    pestanaCupones();
}

/* ---------- BANNERS ---------- */
function leerBanners() { try { return JSON.parse(localStorage.getItem("banners_mpr") || "{}"); } catch (e) { return {}; } }
function pestanaBanners() {
    const b = leerBanners(), nombres = ["Fachada del local", "Interior del local", "Hogar y Cocina", "Tecnología", "Ropa y Accesorios", "Útiles Escolares", "Oficina y Papelería"];
    document.getElementById("pestanaCuerpo").innerHTML = `<p style="color:var(--muted);margin-bottom:16px">Cambia las imágenes del banner principal del inicio. Tamaño ideal: 1150 × 493 px (horizontal). Quedan guardadas en este navegador; para dejarlas fijas, reemplaza <b>imagenes/hero1.jpg … hero7.jpg</b>.</p>
        <div class="banners-adm">${nombres.map((n, i) => `<div class="banner-adm"><img src="${b[i + 1] || "imagenes/hero" + (i + 1) + ".jpg"}" alt="" onerror="this.style.opacity=.2">
            <div><b>Diapositiva ${i + 1}</b> · ${n}${b[i + 1] ? ' <span style="color:var(--ambar)">(personalizada)</span>' : ""}
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><input type="file" accept="image/*" onchange="bannerArchivo(${i + 1}, this)">
            <input class="buscar-admin" id="bu_${i + 1}" placeholder="…o pega una URL" style="min-width:160px"><button class="btn-sec" onclick="bannerUrl(${i + 1})">Usar URL</button>
            ${b[i + 1] ? `<button class="boton-danger" onclick="bannerRestaurar(${i + 1})">Restaurar</button>` : ""}</div></div></div>`).join("")}</div>`;
}
function guardarBanner(n, valor) {
    const b = leerBanners(); b[n] = valor;
    try { localStorage.setItem("banners_mpr", JSON.stringify(b)); } catch (e) { alert("No hay espacio para guardar esa imagen. Usa una más pequeña o una URL."); return; }
    pestanaBanners();
}
function bannerArchivo(n, inp) {
    const f = inp.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => {
        const im = new Image();
        im.onload = () => {
            const W = 1150, H = 493, c = document.createElement("canvas"); c.width = W; c.height = H;
            const k = Math.max(W / im.width, H / im.height), w = im.width * k, h = im.height * k;
            c.getContext("2d").drawImage(im, (W - w) / 2, (H - h) / 2, w, h);
            guardarBanner(n, c.toDataURL("image/jpeg", 0.85));
        };
        im.src = r.result;
    };
    r.readAsDataURL(f);
}
function bannerUrl(n) { const v = document.getElementById("bu_" + n).value.trim(); if (v) guardarBanner(n, v); }
function bannerRestaurar(n) { const b = leerBanners(); delete b[n]; localStorage.setItem("banners_mpr", JSON.stringify(b)); pestanaBanners(); }

/* ---------- AJUSTES (contraseña + respaldo) ---------- */
function exportarSuscriptores() {
    let s = [];
    try { s = JSON.parse(localStorage.getItem("suscriptores_vex") || "[]"); } catch (e) {}
    if (!s.length) { alert("Todavía no hay suscriptores."); return; }
    const l = document.createElement("a");
    l.href = URL.createObjectURL(new Blob(["\ufeffCorreo\n" + s.join("\n")], { type: "text/csv;charset=utf-8" }));
    l.download = "suscriptores-variedades-express.csv"; l.click();
}
function pestanaAjustes() {
    let nSus = 0;
    try { nSus = JSON.parse(localStorage.getItem("suscriptores_vex") || "[]").length; } catch (e) {}
    document.getElementById("pestanaCuerpo").innerHTML = `<div class="resumen" style="position:static;max-width:520px;margin-bottom:22px"><h2>📧 Suscriptores</h2><p style="color:var(--muted);margin-bottom:12px">Correos registrados en el formulario del pie de página: <b style="color:var(--ambar)">${nSus}</b></p><button class="boton" onclick="exportarSuscriptores()">Exportar a Excel (CSV)</button></div>`
        + `<div class="resumen" style="position:static;max-width:520px;margin-bottom:22px"><h2>🔑 Cambiar contraseña</h2>
        <div class="form-admin"><label>Contraseña actual</label><input type="password" id="k_act"><label>Nueva contraseña</label><input type="password" id="k_new"><label>Repite la nueva contraseña</label><input type="password" id="k_rep">
        <span class="error" id="k_err"></span><button class="boton" style="width:100%;margin-top:14px" onclick="cambiarClave()">Guardar contraseña</button></div></div>
        <h2 style="margin-bottom:12px">💾 Respaldo</h2>
        <div class="beneficios" style="grid-template-columns:repeat(3,1fr)">
        <div class="beneficio" style="flex-direction:column;align-items:flex-start"><strong>⬇ Exportar</strong><span>Descarga tus ediciones, cupones y pedidos en un archivo.</span><button class="boton" onclick="exportarRespaldo()">Descargar respaldo</button></div>
        <div class="beneficio" style="flex-direction:column;align-items:flex-start"><strong>⬆ Importar</strong><span>Restaura un respaldo descargado antes.</span><input type="file" accept=".json" onchange="importarRespaldo(this)"></div>
        <div class="beneficio" style="flex-direction:column;align-items:flex-start"><strong>↺ Volver al original</strong><span>Descarta todas las ediciones de productos.</span><button class="boton-danger" onclick="restaurarOriginal()">Restaurar catálogo</button></div></div>`;
}
function cambiarClave() {
    const v = id => document.getElementById(id).value, err = document.getElementById("k_err");
    if (v("k_act") !== claveAdmin()) { err.textContent = "La contraseña actual no es correcta."; return; }
    if (v("k_new").length < 3) { err.textContent = "La nueva contraseña debe tener al menos 3 caracteres."; return; }
    if (v("k_new") !== v("k_rep")) { err.textContent = "Las contraseñas nuevas no coinciden."; return; }
    localStorage.setItem("clave_admin_mpr", v("k_new"));
    err.style.color = "var(--verde)"; err.textContent = "✅ Contraseña actualizada.";
}

/* ---------- RESPALDO ---------- */
function pestanaRespaldo() {
    document.getElementById("pestanaCuerpo").innerHTML = `<div class="beneficios" style="grid-template-columns:repeat(3,1fr)">
        <div class="beneficio" style="flex-direction:column"><strong>⬇ Exportar</strong><span>Descarga tus ediciones y pedidos en un archivo.</span><button class="boton" onclick="exportarRespaldo()">Descargar respaldo</button></div>
        <div class="beneficio" style="flex-direction:column"><strong>⬆ Importar</strong><span>Restaura un respaldo descargado antes.</span><input type="file" accept=".json" onchange="importarRespaldo(this)"></div>
        <div class="beneficio" style="flex-direction:column"><strong>↺ Volver al original</strong><span>Descarta todas las ediciones de productos.</span><button class="boton-danger" onclick="restaurarOriginal()">Restaurar catálogo</button></div></div>`;
}
function exportarRespaldo() {
    const datos = { ediciones: leerEdiciones(), pedidos: pedidosGuardados(), cupones: JSON.parse(localStorage.getItem("cupones_mpr") || "{}"), fecha: new Date().toISOString() };
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(datos, null, 2)], { type: "application/json" }));
    a.download = "respaldo-mpr.json"; a.click();
}
function importarRespaldo(inp) {
    const f = inp.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => {
        try {
            const d = JSON.parse(r.result);
            if (d.ediciones) localStorage.setItem("ediciones_mpr", JSON.stringify(d.ediciones));
            if (d.pedidos) localStorage.setItem("pedidos_mpr", JSON.stringify(d.pedidos));
            if (d.cupones) localStorage.setItem("cupones_mpr", JSON.stringify(d.cupones));
            alert("Respaldo importado."); location.reload();
        } catch (e) { alert("El archivo no es un respaldo válido."); }
    };
    r.readAsText(f);
}
function restaurarOriginal() { if (confirm("¿Descartar todas las ediciones de productos?")) { localStorage.removeItem("ediciones_mpr"); location.reload(); } }

document.addEventListener("DOMContentLoaded", iniciarAdmin);
