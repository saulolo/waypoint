// Prueba de aceptación de SPEC 14 (más iconos, "Recientes", textos encontrados, limpiar mapa y juego).
//
// Uso (necesita un perfil vacío: borra la carpeta antes de cada ejecución):
//   $env:WP_PROFILE = "$env:TEMP\wp-acc"; Remove-Item -Recurse -Force $env:WP_PROFILE -ErrorAction SilentlyContinue
//   node tools/cdp-eval.mjs tools/acceptance/spec-14.js
//
// Devuelve { "<nº>_<nombre>": { pass, detail } }, numerados por orden de los criterios en la spec.
// Notas:
//   - "Recargar" se hace remontando el visor (pasar por "#/" y volver), como en spec-08.js.
//   - Los fallos simulados rechazan con retraso (sleep + throw) para poder leer el estado optimista.
// Fuera de este script:
//   01  sin errores en consola ni peticiones externas → secciones CONSOLE y EXTERNAL REQUESTS de cdp-eval
//       (13 y 33 provocan a propósito errores "[label-layer]" / "[viewer]" en consola).
//       01b comprueba además que no hay errores de página sin capturar.
//   35  grep "indexedDB" js/ui (sin usos).
//   36  grep de colores literales fuera de css/tokens.css (ver spec-02.js).
//   37  spec-08.js, spec-10.js, spec-11.js, spec-12.js, spec-13.js y este script pasan con un WP_PROFILE vacío.
(async () => {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const waitFor = async (fn, ms = 8000) => { const t = Date.now(); while (Date.now() - t < ms) { if (fn()) return true; await sleep(50); } return false; };
  const C = {};
  const ok = (n, pass, detail) => { C[n] = { pass: !!pass, detail }; };
  const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
  const input = async (ev, wait = 0) => { await window.cdpInput(JSON.stringify(ev)); if (wait) await sleep(wait); };
  const M = (type, x, y, extra = {}) => ["Input.dispatchMouseEvent", Object.assign({ type, x, y }, extra)];
  const clickAt = (x, y, wait = 400) => input([M("mouseMoved", x, y), M("mousePressed", x, y, { button: "left", clickCount: 1 }), M("mouseReleased", x, y, { button: "left", clickCount: 1 })], wait);
  const ctr = (e) => { const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };
  const clickEl = (e, wait) => { const c = ctr(e); return clickAt(c.x, c.y, wait); };
  const key = (k, code, vk, text) => input([["Input.dispatchKeyEvent", Object.assign({ type: "keyDown", key: k, code, windowsVirtualKeyCode: vk }, text ? { text } : {})], ["Input.dispatchKeyEvent", { type: "keyUp", key: k, code, windowsVirtualKeyCode: vk }]], 250);
  const drag = async (x0, y0, x1, y1, steps = 10) => {
    const ev = [M("mouseMoved", x0, y0), M("mousePressed", x0, y0, { button: "left", clickCount: 1 })];
    for (let i = 1; i <= steps; i++) ev.push(M("mouseMoved", x0 + ((x1 - x0) * i) / steps, y0 + ((y1 - y0) * i) / steps, { buttons: 1 }));
    await input(ev, 120);
    await input([M("mouseMoved", x1, y1, { buttons: 1 })], 100);
    await input([M("mouseReleased", x1, y1, { button: "left", clickCount: 1 })], 500);
  };
  const css = (e) => getComputedStyle(e);
  const notices = () => $$(".notice__message").map((n) => n.textContent);
  const clearNotices = () => $$(".notice").forEach((n) => n.remove());
  const setVal = (sel, v) => { const e = $(sel); e.value = v; e.dispatchEvent(new Event("input", { bubbles: true })); };
  let pageError = null;
  window.addEventListener("error", (e) => { pageError = e.message; });

  const W = Waypoint;
  const I = W.ui.pinIcons;
  const gs = W.services.gameService, ms = W.services.mapService, mk = W.services.markerService, ls = W.services.labelService;
  const conn = await W.data.db.open();
  const getRec = (store, id) => new Promise((r) => { const q = conn.transaction(store).objectStore(store).get(id); q.onsuccess = () => r(q.result); });
  const putRec = (store, rec) => new Promise((r) => { const tx = conn.transaction(store, "readwrite"); tx.objectStore(store).put(rec); tx.oncomplete = r; });
  const png = async (name) => {
    const c = new OffscreenCanvas(1200, 800); const g = c.getContext("2d"); g.fillStyle = "hsl(200,30%,35%)"; g.fillRect(0, 0, 1200, 800);
    return new File([await c.convertToBlob({ type: "image/png" })], name, { type: "image/png" });
  };
  const importMaps = async (gameId, names) => (await ms.importFiles(gameId, await Promise.all(names.map((n) => png(n + ".png"))))).imported;
  const addPin = async (mapId, icon, extra = {}) => { const p = await mk.create(mapId, Object.assign({ x: 0.2 + Math.random() * 0.6, y: 0.2 + Math.random() * 0.6, name: "x", note: "", icon, color: "gold", size: 32 }, extra)); await sleep(3); return p; };
  const addLabel = async (mapId, text = "Texto", extra = {}) => ls.create(mapId, Object.assign({ x: 0.2 + Math.random() * 0.6, y: 0.2 + Math.random() * 0.6, text, note: "", color: "white", size: 16 }, extra));

  const openViewer = async (id) => {
    window.location.hash = "#/"; await sleep(300);
    window.location.hash = "#/map/" + id;
    await waitFor(() => !!$(".leaflet-image-layer")?.complete); await sleep(1000);
  };
  const glyphIs = (el, id) => { const d = document.createElement("div"); d.innerHTML = I.svg(id); return el?.querySelector(".pin-glyph")?.innerHTML === d.querySelector(".pin-glyph").innerHTML; };
  const pinEls = () => $$(".leaflet-marker-icon.pin:not(.pin--draft)");
  const labelEls = () => $$(".leaflet-marker-icon.label:not(.label--draft)");
  const labelByText = (t) => labelEls().find((e) => e.textContent === t);
  const addPinBtn = () => $('.view-controls__btn[aria-label="Añadir pin"]');
  const addLabelBtn = () => $('.view-controls__btn[aria-label="Añadir texto"]');
  const pickerCats = () => $$(".pin-picker__category").map((c) => ({ label: c.querySelector(".pin-picker__toggle").textContent, n: c.querySelectorAll(".pin-picker__radio").length, el: c }));
  const catOf = (label) => pickerCats().find((c) => c.label === label)?.el;
  const progressExpand = () => { const t = $(".viewer__progress-toggle"); if (t && t.getAttribute("aria-expanded") === "false") t.click(); };
  const progressCollapse = () => { const t = $(".viewer__progress-toggle"); if (t && t.getAttribute("aria-expanded") === "true") t.click(); };
  const progressFilterBtns = () => { progressExpand(); return $$(".viewer__progress-filter-btn"); };
  const progressText = () => $(".viewer__progress-map .viewer__progress-count")?.textContent + "|" + $(".viewer__progress-game .viewer__progress-count")?.textContent;
  const clearBtn = (k) => $(`.viewer__progress-clear-btn[data-clear="${k}"]`);
  const clearVisible = (k) => !!clearBtn(k) && clearBtn(k).offsetParent !== null;

  // ---------- 02–04. Catálogo ----------
  const cats = I.CATEGORIES.map((c) => c.label + ":" + c.icons.length).join(",");
  const allIcons = I.CATEGORIES.flatMap((c) => c.icons);
  ok("02_catalogo", cats === "Por defecto:1,Localizaciones:15,Enemigos:8,Tesoros:11,Equipo:6,Misiones:10,Información:8,Viaje:6,Vehículos:9"
    && allIcons.length === 74 && allIcons.every((i) => i.label), { cats, n: allIcons.length });
  const veh = I.CATEGORIES.find((c) => c.id === "vehicles").icons.map((i) => i.label).join(",");
  const viaje = I.CATEGORIES.find((c) => c.id === "travel").icons.map((i) => i.id);
  ok("03_vehiculos", veh === "Vehículo,Moto,Barco,Nave espacial,Tren,Avión,Helicóptero,Montura,Submarino"
    && !["vehicle", "motorcycle", "boat"].some((i) => viaje.includes(i)), { veh, viaje });
  const NEW = ["spaceship", "train", "plane", "helicopter", "mount", "submarine", "bridge", "lighthouse", "mine", "farm", "temple", "ruins", "blacksmith", "inn", "bank", "merchant", "document", "audio-log", "map", "banner"];
  const svgs = NEW.map((i) => I.svg(i));
  ok("04_glifos_nuevos", NEW.every((i) => I.exists(i) && I.svg(i) !== I.svg("question")) && new Set(svgs).size === NEW.length,
    NEW.filter((i) => I.svg(i) === I.svg("question")));

  // ---------- 05–06. Barco movido y pin con nave ----------
  const gBoat = await gs.create("Barcos", null);
  const [mBoat] = await importMaps(gBoat.id, ["Puerto"]);
  const boat = await addPin(mBoat.id, "boat", { x: 0.3, y: 0.5, color: "red" });
  await openViewer(mBoat.id);
  const boatEl = pinEls()[0];
  const boatGlyph = glyphIs(boatEl, "boat");
  await clickEl(boatEl, 500);
  await clickEl($(".pin-popup__edit"), 600);
  await clickEl($(".pin-editor__icon-btn"), 400);
  const boatChecked = $$(".pin-picker__radio:checked").map((r) => r.value + "@" + r.closest(".pin-picker__category").querySelector(".pin-picker__toggle").textContent);
  ok("05_barco_en_vehiculos", boatGlyph && boatChecked.includes("boat@Vehículos") && $(".pin-editor__icon-text")?.textContent === "Barco", { boatGlyph, boatChecked });
  await clickEl($(".pin-picker .btn--primary"), 200);
  await clickEl($(".pin-editor .btn--cancel"), 400);

  await clickEl(addPinBtn(), 800);
  await clickEl($(".pin-editor__icon-btn"), 400);
  const vehToggle = catOf("Vehículos").querySelector(".pin-picker__toggle");
  if (vehToggle.getAttribute("aria-expanded") === "false") vehToggle.click();
  await sleep(150);
  await clickEl(catOf("Vehículos").querySelector('.pin-picker__radio[value="spaceship"]'), 250);
  await clickEl($(".pin-picker .btn--primary"), 200);
  await clickEl($(".pin-editor .btn--primary"), 800);
  const ships = (await mk.listByMap(mBoat.id)).filter((p) => p.icon === "spaceship");
  await openViewer(mBoat.id);
  ok("06_pin_nave", ships.length === 1 && pinEls().some((e) => glyphIs(e, "spaceship")), { saved: ships.length });

  // ---------- 19–24. "Recientes" ----------
  const gEmpty = await gs.create("Vacío", null);
  const [mEmpty] = await importMaps(gEmpty.id, ["Nada"]);
  await openViewer(mEmpty.id);
  await clickEl(addPinBtn(), 800);
  await clickEl($(".pin-editor__icon-btn"), 400);
  const emptyCats = pickerCats().map((c) => c.label);
  ok("19_sin_recientes", !$(".pin-picker__category--recent") && emptyCats.length === 9 && emptyCats[0] === "Por defecto", emptyCats);
  await clickEl($(".pin-picker .btn--primary"), 200);
  await clickEl($(".pin-editor .btn--cancel"), 400);

  const gRec = await gs.create("Recientes", null);
  const [mRec] = await importMaps(gRec.id, ["Ruta"]);
  for (const i of ["door", "plane", "door", "chest"]) await addPin(mRec.id, i);
  await openViewer(mRec.id);
  await clickEl(addPinBtn(), 800);
  await clickEl($(".pin-editor__icon-btn"), 400);
  const rc = pickerCats()[0];
  const recLabels = [...rc.el.querySelectorAll(".pin-picker__label")].map((l) => l.textContent);
  const recOpen = rc.el.querySelector(".pin-picker__toggle").getAttribute("aria-expanded") === "true";
  ok("20_recientes_orden", rc.label === "Recientes" && recOpen && recLabels.join(",") === "Cofre,Puerta,Avión", { first: rc.label, recOpen, recLabels });
  ok("22_otro_juego_no", !recLabels.includes("Barco") && !recLabels.includes("Nave espacial"), recLabels);
  await clickEl(rc.el.querySelector('.pin-picker__radio[value="plane"]'), 300);
  const planeChecked = $$(".pin-picker__radio:checked").map((r) => r.value + "@" + r.closest(".pin-picker__category").querySelector(".pin-picker__toggle").textContent);
  ok("23_elegir_en_recientes", glyphIs($(".pin--draft"), "plane") && planeChecked.includes("plane@Recientes") && planeChecked.includes("plane@Vehículos"), planeChecked);
  await clickEl($(".pin-picker .btn--primary"), 200);
  await clickEl($(".pin-editor .btn--cancel"), 400);

  for (const i of ["key", "gem", "coin", "boss", "train"]) await addPin(mRec.id, i); // 8 distintos: door, plane, chest + 5
  await openViewer(mRec.id);
  await clickEl(addPinBtn(), 800);
  await clickEl($(".pin-editor__icon-btn"), 400);
  const rec8 = [...pickerCats()[0].el.querySelectorAll(".pin-picker__radio")].map((r) => r.value);
  ok("21_seis_mas_recientes", rec8.join(",") === "train,boss,coin,gem,key,chest", rec8);
  await clickEl($(".pin-picker .btn--primary"), 200);
  await clickEl($(".pin-editor .btn--cancel"), 400);
  const svcRec = await mk.recentIcons(gRec.id, 6);
  const svcEmpty = await mk.recentIcons(gEmpty.id, 6);
  ok("24_recentIcons", svcRec.join(",") === "train,boss,coin,gem,key,chest" && Array.isArray(svcEmpty) && svcEmpty.length === 0, { svcRec, svcEmpty });

  // ---------- 07–18. Textos encontrados ----------
  const gTxt = await gs.create("Textos", null);
  const [mTxt] = await importMaps(gTxt.id, ["Pueblo"]);
  await addPin(mTxt.id, "door", { x: 0.15, y: 0.15 });
  const lab = await addLabel(mTxt.id, "Hola", { x: 0.5, y: 0.5 });
  const legacy = await addLabel(mTxt.id, "Viejo", { x: 0.3, y: 0.7 });
  const legacyRec = await getRec("labels", legacy.id); delete legacyRec.found; await putRec("labels", legacyRec);
  await openViewer(mTxt.id);
  const progress0 = progressText(), fav0 = W.ui.favicon.isComplete();
  const glyphOp = (t) => css(labelByText(t).querySelector(".label-glyph")).opacity;
  const openPopup = async (t) => { await clickEl(labelByText(t).querySelector(".label-text"), 500); return $(".label-popup"); };
  let pop = await openPopup("Hola");
  const eye = () => $(".label-popup__found");
  const header = pop?.querySelector(".pin-popup__header");
  const eyeRight = eye() && header && header.lastElementChild === eye() && header.querySelector(".label-popup__text") && eye().getBoundingClientRect().left > header.querySelector(".label-popup__text").getBoundingClientRect().right - 1;
  ok("07_ojo_en_popup", !!eye() && eyeRight && eye().textContent.trim() === "" && eye().getAttribute("aria-label") === "Encontrado" && eye().getAttribute("aria-pressed") === "false"
    && pop.querySelector(".label-popup__edit")?.textContent === "Editar" && pop.querySelector(".label-popup__delete")?.textContent === "Borrar",
    { eyeRight, pressed: eye()?.getAttribute("aria-pressed") });
  const svgShown = () => [...eye().querySelectorAll("svg")].map((s) => !s.hasAttribute("hidden"));
  await clickEl(eye(), 400);
  const after1 = { pressed: eye().getAttribute("aria-pressed"), svgs: svgShown(), cls: labelByText("Hola").classList.contains("label--found"), op: glyphOp("Hola"), popup: !!$(".label-popup") };
  ok("08_marcar", after1.pressed === "true" && after1.svgs.join() === "false,true" && after1.cls && after1.op === "0.4" && after1.popup, after1);
  await clickEl(eye(), 400);
  const after2 = { pressed: eye().getAttribute("aria-pressed"), svgs: svgShown(), op: glyphOp("Hola") };
  ok("09_desmarcar", after2.pressed === "false" && after2.svgs.join() === "true,false" && after2.op === "1", after2);
  eye().focus();
  await window.cdpKey("Enter"); await sleep(300);
  const byEnter = eye().getAttribute("aria-pressed");
  await key(" ", "Space", 32, " ");
  const bySpace = eye().getAttribute("aria-pressed");
  ok("10_teclado", byEnter === "true" && bySpace === "false", { byEnter, bySpace });
  await clickEl(eye(), 600); // encontrado
  const progress1 = progressText(), fav1 = W.ui.favicon.isComplete();
  const rec1 = await getRec("labels", lab.id);
  await window.cdpKey("Escape"); await sleep(300);

  // 14: hover y popup abierto
  const hc = ctr(labelByText("Hola").querySelector(".label-text"));
  await input([M("mouseMoved", hc.x, hc.y)], 300);
  const opHover = glyphOp("Hola");
  pop = await openPopup("Hola");
  const opPopup = glyphOp("Hola");
  await window.cdpKey("Escape"); await sleep(300);
  const d0 = ctr(labelByText("Hola").querySelector(".label-text"));
  await drag(d0.x, d0.y, d0.x + 80, d0.y + 40);
  await sleep(400);
  const moved = await getRec("labels", lab.id);
  ok("14_opacidad_y_arrastre", opHover === "0.4" && opPopup === "0.4" && moved.x > rec1.x && moved.y > rec1.y && moved.found === true, { opHover, opPopup, x: [rec1.x, moved.x] });

  // 17: progreso y favicon
  ok("17_no_cuenta_progreso", progress0 === progress1 && fav0 === fav1 && fav1 === false, { progress0, progress1, fav0, fav1 });

  // 18: filtro "Encontrados" apagado
  await waitFor(() => progressFilterBtns().every((b) => !b.disabled));
  const foundFilter = progressFilterBtns()[1];
  await clickEl(foundFilter, 500);
  const filterOff = foundFilter.getAttribute("aria-pressed") === "false";
  const stillThere = !!labelByText("Hola");
  await clickEl(foundFilter, 500);
  progressCollapse();
  ok("18_filtro_no_oculta_textos", filterOff && stillThere, { filterOff, stillThere });

  // 11: registro y recarga
  await openViewer(mTxt.id);
  const reloadCls = labelByText("Hola")?.classList.contains("label--found");
  pop = await openPopup("Hola");
  const reloadPressed = eye()?.getAttribute("aria-pressed");
  await window.cdpKey("Escape"); await sleep(300);
  ok("11_guardado_y_recarga", rec1.found === true && rec1.createdAt === lab.createdAt && reloadCls && reloadPressed === "true", { found: rec1.found, reloadCls, reloadPressed });

  // 12: texto nuevo por la UI y texto sin campo found
  await clickEl(addLabelBtn(), 800);
  setVal(".label-editor__text", "Nuevo");
  await clickEl($(".label-editor .btn--primary"), 800);
  const created = (await ls.listByMap(mTxt.id)).find((l) => l.text === "Nuevo");
  pop = await openPopup("Viejo");
  const legacyPressed = eye()?.getAttribute("aria-pressed");
  const legacyOp = glyphOp("Viejo");
  await window.cdpKey("Escape"); await sleep(300);
  ok("12_nuevo_y_antiguo", created?.found === false && !("found" in legacyRec) && legacyPressed === "false" && legacyOp === "1", { created: created?.found, legacyPressed, legacyOp });

  // 13: fallo al guardar
  const origSetFound = ls.setFound;
  ls.setFound = () => sleep(300).then(() => { throw new Error("fallo simulado (spec-14 criterio 13)"); });
  clearNotices();
  pop = await openPopup("Viejo");
  await clickEl(eye(), 50);
  const optimistic = eye().getAttribute("aria-pressed") === "true" && labelByText("Viejo").classList.contains("label--found");
  await sleep(700);
  const reverted = { pressed: eye().getAttribute("aria-pressed"), op: glyphOp("Viejo"), notices: notices() };
  ls.setFound = origSetFound;
  await window.cdpKey("Escape"); await sleep(300);
  ok("13_fallo_revierte", optimistic && reverted.pressed === "false" && reverted.op === "1" && reverted.notices.includes("No se pudo marcar el texto."), { optimistic, reverted });

  // 15: editar un texto encontrado
  pop = await openPopup("Hola");
  await clickEl($(".label-popup__edit"), 600);
  const draftFound = $(".label--draft")?.classList.contains("label--found");
  setVal(".label-editor__text", "Adiós");
  await sleep(150);
  await clickEl($(".label-editor .btn--primary"), 800);
  const edited = await getRec("labels", lab.id);
  ok("15_editar_encontrado", draftFound && edited.text === "Adiós" && edited.found === true && labelByText("Adiós")?.classList.contains("label--found") && glyphOp("Adiós") === "0.4",
    { draftFound, text: edited.text, found: edited.found });

  // 16: servicio
  const before16 = JSON.stringify(await getRec("labels", lab.id));
  const badType = await ls.setFound(lab.id, "sí").then(() => "resolved", (e) => e instanceof ls.InvalidLabelError);
  const after16 = JSON.stringify(await getRec("labels", lab.id));
  const missing = await ls.setFound("no-existe", true).then(() => "resolved", (e) => e instanceof ls.InvalidLabelError);
  ok("16_setFound_validacion", badType === true && before16 === after16 && missing === true, { badType, missing });

  // ---------- 25–34. Limpiar ----------
  const gZ = await gs.create("Zelda", null), gO = await gs.create("Otro", null);
  const [mA, mB, mC] = await importMaps(gZ.id, ["Hyrule", "Lorule", "Cielo"]);
  const [mO] = await importMaps(gO.id, ["Isla"]);
  for (let i = 0; i < 3; i++) { const p = await addPin(mA.id, "door"); await mk.setFound(p.id, true); }
  await addLabel(mA.id, "A1"); await addLabel(mA.id, "A2");
  await addPin(mB.id, "chest"); await addLabel(mB.id, "B1");
  await addPin(mO.id, "gem"); await addLabel(mO.id, "O1");
  await ms.setHidePending(mA.id, true);

  // 26: juego sin nada / mapa vacío con otros mapas con pines
  await openViewer(mEmpty.id);
  progressExpand(); await sleep(150);
  const emptyNone = !clearVisible("map") && !clearVisible("game");
  await openViewer(mC.id);
  progressExpand(); await sleep(150);
  const emptyMapOnlyGame = !clearVisible("map") && clearVisible("game");
  ok("26_ocultos_sin_nada", emptyNone && emptyMapOnlyGame, { emptyNone, emptyMapOnlyGame });

  // 27: primer texto lo muestra; borrar el último lo oculta
  await clickEl(addLabelBtn(), 800);
  setVal(".label-editor__text", "Primero");
  await clickEl($(".label-editor .btn--primary"), 800);
  progressExpand(); await sleep(150);
  const shownLive = clearVisible("map");
  pop = await openPopup("Primero");
  await clickEl($(".label-popup__delete"), 500);
  await clickEl($("dialog[open] .btn--danger"), 700);
  progressExpand(); await sleep(150);
  const hiddenLive = !clearVisible("map") && clearVisible("game");
  ok("27_visibilidad_en_vivo", shownLive && hiddenLive, { shownLive, hiddenLive });

  // 25: botones bajo los filtros, solo desplegado
  await openViewer(mA.id);
  progressCollapse(); await sleep(150);
  const collapsedNone = !clearVisible("map") && !clearVisible("game");
  progressExpand(); await sleep(150);
  const filterBottom = $(".viewer__progress-filter").getBoundingClientRect().bottom;
  const below = clearBtn("map").getBoundingClientRect().top >= filterBottom && clearBtn("game").getBoundingClientRect().top >= filterBottom;
  ok("25_botones_en_progreso", collapsedNone && clearVisible("map") && clearVisible("game") && clearBtn("map").classList.contains("btn--danger") && clearBtn("game").classList.contains("btn--danger") && below
    && clearBtn("map").textContent === "Limpiar mapa" && clearBtn("game").textContent === "Limpiar juego", { collapsedNone, below });

  // 28–29: diálogo y cancelar
  const favComplete = W.ui.favicon.isComplete();
  await clickEl(clearBtn("map"), 600);
  const dlg = $("dialog[open]");
  const dlgInfo = dlg && { title: dlg.querySelector(".dialog__title").textContent, msg: dlg.querySelector(".dialog__message").textContent, compact: dlg.classList.contains("dialog--compact"), btn: dlg.querySelector(".btn--danger")?.textContent };
  ok("28_dialogo_mapa", dlgInfo && dlgInfo.title === "¿Limpiar mapa?" && dlgInfo.msg === "Se borrarán 3 pines y 2 textos de «Hyrule». No se puede deshacer." && dlgInfo.compact && dlgInfo.btn === "Borrar", dlgInfo);
  await window.cdpKey("Escape"); await sleep(400);
  const afterEsc = await ms.annotationCounts(mA.id);
  progressExpand(); await sleep(100);
  await clickEl(clearBtn("map"), 600);
  await clickEl($("dialog[open] .btn--cancel"), 400);
  const afterCancel = await ms.annotationCounts(mA.id);
  ok("29_cancelar", afterEsc.pins === 3 && afterEsc.labels === 2 && afterCancel.pins === 3 && afterCancel.labels === 2 && !$("dialog[open]"), { afterEsc, afterCancel });

  // 33: fallo al limpiar
  const origClearMap = ms.clearMap;
  ms.clearMap = () => sleep(200).then(() => { throw new Error("fallo simulado (spec-14 criterio 33)"); });
  clearNotices();
  const before33 = progressText();
  progressExpand(); await sleep(100);
  await clickEl(clearBtn("map"), 600);
  await clickEl($("dialog[open] .btn--danger"), 800);
  const fail33 = { notices: notices(), counts: await ms.annotationCounts(mA.id), progress: progressText(), dom: pinEls().length + labelEls().length };
  ms.clearMap = origClearMap;
  ok("33_fallo_limpiar", fail33.notices.includes("No se pudo limpiar el mapa.") && fail33.counts.pins === 3 && fail33.counts.labels === 2 && fail33.progress === before33 && fail33.dom === 5,
    fail33); // 3 pines (encontrados: hidePending no los oculta) y 2 textos

  // 30: confirmar limpiar mapa
  clearNotices();
  progressExpand(); await sleep(100);
  await clickEl(clearBtn("map"), 600);
  await clickEl($("dialog[open] .btn--danger"), 900);
  const after30 = {
    a: await ms.annotationCounts(mA.id), b: await ms.annotationCounts(mB.id),
    dom: pinEls().length + labelEls().length, map: $(".viewer__progress-map .viewer__progress-count").textContent,
    favicon: $("#app-favicon").getAttribute("href"), notices: notices(), favComplete,
  };
  ok("30_limpiar_mapa", after30.a.pins === 0 && after30.a.labels === 0 && after30.b.pins === 1 && after30.b.labels === 1 && after30.dom === 0 && after30.map === "0 / 0"
    && /img\/favicon\.svg$/.test(after30.favicon) && favComplete === true && after30.notices.includes("Mapa limpio."), after30);

  // 34: singular ("1 pin", "1 texto", "1 mapa")
  await openViewer(mB.id);
  progressExpand(); await sleep(150);
  await clickEl(clearBtn("map"), 600);
  const msgB = $("dialog[open] .dialog__message")?.textContent;
  await clickEl($("dialog[open] .btn--cancel"), 400);
  await openViewer(mO.id);
  progressExpand(); await sleep(150);
  await clickEl(clearBtn("game"), 600);
  const msgO = $("dialog[open] .dialog__message")?.textContent;
  await clickEl($("dialog[open] .btn--cancel"), 400);
  ok("34_singular", msgB === "Se borrarán 1 pin y 1 texto de «Lorule». No se puede deshacer." && msgO === "Se borrarán 1 pin y 1 texto de 1 mapa de «Otro». No se puede deshacer.", { msgB, msgO });

  // 31: limpiar juego
  await openViewer(mB.id);
  progressExpand(); await sleep(150);
  clearNotices();
  await clickEl(clearBtn("game"), 600);
  const msgGame = $("dialog[open] .dialog__message")?.textContent;
  await clickEl($("dialog[open] .btn--danger"), 900);
  const gameCounts = await ms.gameAnnotationCounts(gZ.id), otherCounts = await ms.gameAnnotationCounts(gO.id);
  const after31 = { msgGame, gameCounts, otherCounts, game: $(".viewer__progress-game .viewer__progress-count").textContent, notices: notices(), buttons: [clearVisible("map"), clearVisible("game")] };
  ok("31_limpiar_juego", msgGame === "Se borrarán 1 pin y 1 texto de los 3 mapas de «Zelda». No se puede deshacer." && gameCounts.pins === 0 && gameCounts.labels === 0
    && otherCounts.pins === 1 && otherCounts.labels === 1 && after31.game === "0 / 0" && after31.notices.includes("Juego limpio.") && !after31.buttons[0] && !after31.buttons[1], after31);

  // 32: no borra mapas, imágenes ni juegos; conserva filtros
  const mapsZ = await ms.listByName(gZ.id);
  const images = await Promise.all(mapsZ.map((m) => W.data.mapsRepository.getImage(m.id)));
  const games = (await gs.listSorted()).map((g) => g.id);
  const recA = await getRec("maps", mA.id);
  ok("32_conserva_mapas", mapsZ.length === 3 && images.every((b) => b && b.size > 0) && games.includes(gZ.id) && recA.hidePending === true, { maps: mapsZ.length, hidePending: recA.hidePending });

  ok("01b_sin_errores_de_pagina", !pageError, pageError);
  const order = Object.keys(C).sort((a, b) => parseInt(a) - parseInt(b) || a.localeCompare(b));
  const out = {};
  order.forEach((k) => { out[k] = C[k]; });
  return JSON.stringify(out);
})()
