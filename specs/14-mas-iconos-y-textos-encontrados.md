# SPEC 14 — Más iconos y textos encontrados

> **Estado:** Implementado
> **Depende de:** SPEC 08, SPEC 09, SPEC 10, SPEC 11
> **Fecha:** 2026-12-13
> **Objetivo:** Ampliar el catálogo de iconos de pin con 20 glifos nuevos (entre ellos una categoría "Vehículos" con nave espacial y tren) y una categoría "Recientes" con los 6 últimos iconos usados en el juego, permitir marcar un texto como encontrado con el botón ojo de su popup, que lo deja translúcido como a los pines, y borrar de una vez, con confirmación, todos los pines y textos del mapa o del juego desde el panel de progreso.
> **Enmienda (2026-12-13):** la categoría "Recientes" se añadió tras implementar los pasos 1–7, a petición del usuario (pasos 8 y 9).
> **Enmienda 2 (2026-12-13):** "Limpiar mapa" y "Limpiar juego" se añadieron tras implementar los pasos 1–9, a petición del usuario (pasos 10 y 11).

## Por qué existe esta spec

El catálogo de SPEC 08/09 (8 categorías, 54 iconos) se queda corto para juegos de ciencia ficción y de mundo abierto: no hay nave espacial, tren, avión, puente ni herrero.
Los vehículos están repartidos dentro de "Viaje" junto a puertas y portales; con los nuevos merecen categoría propia.
Además, los textos de SPEC 10 no se pueden marcar como hechos: el usuario los usa también como recordatorios y quiere atenuarlos igual que un pin encontrado.
Con 74 iconos, buscar en su categoría los que se repiten (avión, puerta…) cuesta: el usuario quiere tenerlos siempre a mano.
Para empezar de cero un mapa o un juego hoy hay que borrar pin a pin y texto a texto: el usuario quiere devolver las imágenes a su estado original de una vez.

## Alcance

**Dentro:**

- **Iconos nuevos** en `js/ui/pin-icons.js`, dibujados para Waypoint con el mismo estilo (viewBox 24×24, `body` con `currentColor` y contorno, `detail` opcional; legibles a 20 px):
  - **Vehículos** (categoría nueva, la última del selector, `id: "vehicles"`):
    - Se mueven aquí desde "Viaje", sin cambiar su `id`: `vehicle` (Vehículo), `motorcycle` (Moto), `boat` (Barco).
    - Nuevos: `spaceship` (Nave espacial), `train` (Tren), `plane` (Avión), `helicopter` (Helicóptero), `mount` (Montura), `submarine` (Submarino).
  - **Localizaciones** suma: `bridge` (Puente), `lighthouse` (Faro), `mine` (Mina), `farm` (Granja), `temple` (Templo), `ruins` (Ruinas).
  - **Misiones** suma: `blacksmith` (Herrero), `inn` (Posada), `bank` (Banco), `merchant` (Mercader ambulante).
  - **Tesoros** suma: `document` (Documento), `audio-log` (Grabación), `map` (Mapa), `banner` (Estandarte).
  - "Viaje" queda con `door`, `exit`, `fast-travel`, `garage`, `stairs`, `portal`.
  - Los nuevos van al final de su categoría, en el orden de esta lista.
  - El catálogo pasa a 9 categorías y 74 iconos. Recuentos por categoría, en orden: Por defecto 1, Localizaciones 15, Enemigos 8, Tesoros 11, Equipo 6, Misiones 10, Información 8, Viaje 6, Vehículos 9.
  - Los pines guardados con `vehicle`, `motorcycle` o `boat` siguen pintando su glifo (el `id` no cambia).
  - El estilo inicial del editor (`exclamation`) y "Último usado" no cambian.
- **Textos encontrados** (SPEC 10), con el patrón de los pines de SPEC 09:
  - **Botón ojo en el popup** del texto guardado: cabecera nueva `.pin-popup__header` con el texto a la izquierda y el botón `.label-popup__found` a la derecha, junto a la ×.
    - Mismo botón que el de los pines: solo icono (ojo abierto = pendiente, ojo tachado = encontrado; los dos SVG en el DOM con `toggleAttribute("hidden")`), `aria-pressed`, `aria-label` fijo "Encontrado", `title` "Marcar como encontrado" / "Marcar como pendiente".
    - Clic, Enter o Espacio alternan el estado. El popup sigue abierto y el foco se queda en el botón.
    - "Editar" y "Borrar" siguen en la fila de abajo.
  - **Aspecto:** clase `.label--found` en el icono del texto; su `.label-glyph` (texto y contorno) baja a `--pin-found-opacity` (0,4).
    - Siempre translúcido: también con hover, con el popup abierto y mientras se arrastra.
    - El tooltip de la nota (SPEC 11) y el popup no cambian.
    - Se sigue pudiendo mover, editar y borrar.
  - **Guardar:** campo `found` del texto en el store `labels`, con `labelService.setFound`.
    - Cambio optimista: la UI cambia antes de que termine la escritura.
    - Si falla: aviso "No se pudo marcar el texto." (`notice.show`), y el texto y el botón vuelven al estado anterior.
  - **Textos nuevos** nacen pendientes (`found: false`). El panel "Añadir texto" no cambia.
  - **Editar** (SPEC 11): `labelService.update` conserva `found`. En modo edición, el borrador de un texto encontrado lleva `.label--found`.
  - Los textos encontrados **no** cuentan en el panel de progreso (SPEC 12) ni en el favicon (SPEC 13), y los filtros Pendientes / Encontrados **no** los ocultan.
- **Categoría "Recientes"** (enmienda) en el selector de iconos del panel de pin (`.pin-picker`):
  - La primera del selector, antes de "Por defecto". `id` de categoría `"recent"`, título "Recientes".
  - Contiene los **6 últimos iconos distintos** usados en los pines del juego del mapa abierto, del más reciente al más antiguo. "Usado" = el `icon` de un pin guardado; el orden lo da el `createdAt` más alto de cada icono.
  - Con menos de 6 iconos distintos en el juego, muestra los que haya. Sin pines en el juego, la categoría no aparece.
  - Se calcula al abrir el panel de pin (añadir o editar), con una lectura, como "Último usado". No se actualiza mientras el panel está abierto.
  - Editar un pin no cambia su `createdAt` (SPEC 11), así que cambiarle el icono no lo sube a "Recientes".
  - Los iconos siguen también en su categoría original. Elegir uno en "Recientes" equivale a elegirlo allí.
  - Sus opciones son radios de otro grupo (`name` propio): el icono actual se ve marcado a la vez en "Recientes" y en su categoría.
  - Al abrir el selector por primera vez, "Recientes" está expandida, además de la categoría del icono actual. Se pliega y despliega como las demás.
  - Un `icon` guardado que no esté en el catálogo no entra en la lista.
- **Limpiar mapa y limpiar juego** (enmienda 2), en el panel de progreso del visor (`.viewer__progress`, SPEC 12):
  - Dos botones pequeños `.btn--danger` en una fila nueva `.viewer__progress-clear`, debajo de los filtros: **"Limpiar mapa"** (`data-clear="map"`) y **"Limpiar juego"** (`data-clear="game"`).
  - Solo se ven con el panel desplegado, como los filtros. Plegado, no hay botones.
  - "Limpiar mapa" se oculta si el mapa abierto no tiene pines ni textos; "Limpiar juego", si ningún mapa del juego los tiene. Se actualizan en vivo al crear o borrar pines y textos.
  - **Qué borra:** todos los pines (store `markers`) y textos (store `labels`) del mapa abierto, o de todos los mapas del juego. No toca mapas, imágenes, juegos ni los filtros `hideFound` / `hidePending`.
  - **Confirmación** con `dialog.confirm` (`.dialog--compact`, `danger: true`, botón "Borrar"):
    - Mapa: título "¿Limpiar mapa?", mensaje "Se borrarán N pines y M textos de «Nombre del mapa». No se puede deshacer."
    - Juego: título "¿Limpiar juego?", mensaje "Se borrarán N pines y M textos de los K mapas de «Nombre del juego». No se puede deshacer."
    - Las cifras se leen de IndexedDB al pulsar, antes de abrir el diálogo. "1 pin" / "1 texto" / "1 mapa" en singular.
    - Cancelar o Esc no borra nada.
  - **Al confirmar:**
    - Borrado en una sola transacción sobre `markers` y `labels`: o se borra todo o nada.
    - El mapa abierto se queda sin pines ni textos al momento (sin recargar).
    - El panel de progreso queda en "0/0" en Mapa (y en Juego si se limpió el juego, o con las cifras de los otros mapas si solo se limpió el mapa). El favicon vuelve al normal (SPEC 13).
    - Aviso "Mapa limpio." o "Juego limpio." (`notice.show`).
    - "Último usado" y "Recientes" quedan vacíos si ya no hay pines en el juego.
  - **Si falla:** aviso "No se pudo limpiar el mapa." o "No se pudo limpiar el juego.", y nada cambia.
  - Con un popup abierto, se cierra antes de borrar. En los modos de añadir y editar el panel de progreso está oculto (SPEC 12), así que no se puede limpiar a la vez.
- Crear `tools/acceptance/spec-14.js`.

**Fuera de alcance (para specs futuras):**

- Que los textos cuenten en el progreso o en el favicon.
- Filtros Pendientes / Encontrados para textos.
- Filtrar o mostrar/ocultar pines por categoría.
- Buscador de iconos en el selector.
- Iconos "más usados" por frecuencia, favoritos fijados a mano o lista global de todos los juegos.
- "Recientes" para textos (no tienen icono).
- Deshacer una limpieza, papelera o copia de seguridad antes de borrar.
- Limpiar solo pines o solo textos, solo los encontrados, o un mapa desde la biblioteca.
- Exportar / importar datos.
- Iconos subidos por el usuario o importados.
- Renombrar o reordenar iconos y categorías existentes, salvo mover los tres vehículos.
- Marcar varios textos a la vez, o marcar al crear.

## Modelo de datos

No hay migración: el esquema sigue en v3.
Los iconos nuevos son `id` nuevos dentro del campo `icon` de `markers` (SPEC 08), que ya acepta cualquier `id` del catálogo.

```js
// Store "labels" (SPEC 10) — campo nuevo
const label = {
  // …campos de SPEC 10
  found: false, // true = encontrado; ausente (textos de SPEC 10/11) = false
};
```

Convenciones:

- La UI lee `label.found === true`; cualquier otro valor cuenta como `false`.
- `setFound` no cambia `createdAt` ni ningún otro campo.
- `labelService.update` no acepta `found`: lo conserva, como `markerService.update`.

API nueva en `Waypoint.services.markerService` (enmienda), sin datos nuevos:

```js
markerService.recentIcons(gameId, limit); // → Promise<string[]>; ids de icono distintos, del uso más reciente al más antiguo, como mucho `limit`
```

Lee los pines de todos los mapas del juego (como `lastStyle`). Juego sin pines → `[]`.
El filtro de ids desconocidos lo hace la UI con el catálogo (`pinIcons.label` no sirve: devuelve la de `question`), no el servicio.

API nueva para limpiar (enmienda 2), sin datos nuevos:

```js
// Waypoint.data.mapsRepository
mapsRepository.clearAnnotations(mapIds); // → Promise<void>; una transacción sobre markers y labels, borra los de esos mapas
mapsRepository.countAnnotations(mapIds); // → Promise<{ pins, labels }>; recuento por el índice mapId

// Waypoint.services.mapService
mapService.clearMap(mapId);              // → Promise<void>
mapService.clearGame(gameId);            // → Promise<void>; todos los mapas del juego
mapService.annotationCounts(mapId);      // → Promise<{ pins, labels }>
mapService.gameAnnotationCounts(gameId); // → Promise<{ pins, labels, maps }>
```

`clearMap` rechaza con `MapNotFoundError` si el mapa no existe, sin borrar nada.
`clearGame` sobre un juego sin mapas no hace nada.

API nueva en la UI:

```js
pins.clear();   // pin-layer: quita todos los pines de la capa y de memoria; emite onCountsChange
labels.clear(); // label-layer: quita todos los textos de la capa y de memoria
labels.count(); // label-layer: nº de textos del mapa en memoria
// labelLayer.create(…, { onCountChange(n) }): tras load, add, borrar y clear
progressHud.setClearable({ map: boolean, game: boolean }); // muestra u oculta cada botón
// progressHud.create({ onToggleFilter, onClear(scope) }), scope = "map" | "game"
```

API nueva en `Waypoint.services.labelService`:

```js
labelService.create(mapId, { … }); // ahora guarda found: false
labelService.setFound(id, found);  // → Promise<label>; solo cambia found
```

`setFound` lanza `InvalidLabelError` si `found` no es booleano (sin escribir nada) y rechaza con `InvalidLabelError` si el texto no existe.
Usa `labelsRepository.update`; el repositorio no cambia.

Catálogo (`pinIcons.CATEGORIES`), nueva entrada al final:

```js
{ id: "vehicles", label: "Vehículos", icons: [
  { id: "vehicle", label: "Vehículo" }, { id: "motorcycle", label: "Moto" }, { id: "boat", label: "Barco" },
  { id: "spaceship", label: "Nave espacial" }, { id: "train", label: "Tren" }, { id: "plane", label: "Avión" },
  { id: "helicopter", label: "Helicóptero" }, { id: "mount", label: "Montura" }, { id: "submarine", label: "Submarino" },
] }
```

## Archivos

Modificados:

- `js/ui/pin-icons.js`: categoría "Vehículos", vehículos fuera de "Viaje", 20 glifos nuevos; comentario de cabecera (9 categorías, 74 iconos).
- `js/services/label-service.js`: `found: false` en `create`; `setFound`; comentario de cabecera.
- `js/ui/label-layer.js`: cabecera del popup con el botón ojo, clase `.label--found`, cambio optimista con aviso y vuelta atrás; comentario de cabecera.
- `js/ui/label-editor.js`: `.label--found` en el borrador al editar un texto encontrado.
- `js/services/marker-service.js`: `recentIcons`; comentario de cabecera.
- `js/ui/pin-editor.js`: categoría "Recientes" en el selector; comentario de cabecera.
- `js/ui/pin-icons.js`: `pinIcons.exists(id)` para filtrar ids desconocidos.
- `css/pins.css`: solo si "Recientes" necesita estilo propio.
- `js/data/maps-repository.js`: `clearAnnotations` y `countAnnotations`.
- `js/services/map-service.js`: `clearMap`, `clearGame`, `annotationCounts`, `gameAnnotationCounts`.
- `js/ui/pin-layer.js`: `clear()`.
- `js/ui/label-layer.js`: `clear()`, `count()`, opción `onCountChange`.
- `js/ui/progress-hud.js`: fila `.viewer__progress-clear`, `setClearable`, opción `onClear`.
- `js/ui/viewer-view.js`: visibilidad de los botones, confirmación, borrado y refresco de capas, progreso y favicon.
- `css/progress.css`: fila de los botones de limpiar.
- `css/labels.css`: `.label--found .label-glyph`; cabecera del popup del texto si la de `pins.css` no basta.
- `tools/acceptance/spec-08.js`: recuentos del selector (`1,15,8,11,6,10,8,6,9`, 74 iconos); categorías iniciales y recuentos sin contar "Recientes".
- `tools/acceptance/spec-10.js` / `spec-11.js`: solo si algún criterio depende de la estructura del popup del texto.
- `README.md`: iconos nuevos y categoría "Vehículos"; categoría "Recientes"; marcar textos; limpiar mapa y juego; estado SPEC 14.
- `CLAUDE.md`: campo `found` de `labels` y `labelService.setFound`; catálogo de 9 categorías y 74 iconos; `markerService.recentIcons` y "Recientes" en el selector; limpiar mapa / juego (`clearAnnotations`, una transacción); textos encontrados fuera del progreso y de los filtros; `spec-14.js` en la regresión.

Nuevos:

- `tools/acceptance/spec-14.js`.

## Plan de implementación

1. Categoría "Vehículos": crear la categoría al final, mover `vehicle`, `motorcycle` y `boat` desde "Viaje" y ajustar `spec-08.js` a los recuentos intermedios. Prueba manual: el selector muestra "Vehículos" la última con los tres; un pin guardado con `boat` se sigue pintando.
2. Glifos de vehículos: `spaceship`, `train`, `plane`, `helicopter`, `mount`, `submarine`. Prueba manual: los seis se ven nítidos a 20 px en el selector y en un pin, en colores claros y en Negro.
3. Glifos de Localizaciones: `bridge`, `lighthouse`, `mine`, `farm`, `temple`, `ruins`. Prueba manual: igual que el paso 2.
4. Glifos de Misiones y Tesoros: `blacksmith`, `inn`, `bank`, `merchant`, `document`, `audio-log`, `map`, `banner`; cabecera de `pin-icons.js` y `spec-08.js` con 9 categorías y 74 iconos. Prueba manual: igual que el paso 2; `spec-08.js` pasa.
5. Servicio: `labelService.setFound` y `found: false` en `create`. Prueba manual: desde consola, `setFound(id, true)` guarda `found: true` sin tocar `createdAt`; `setFound(id, "sí")` lanza `InvalidLabelError`; `update` conserva `found`.
6. Aspecto y botón: `.label--found` en `label-layer.js` según `label.found`, estilo en `css/labels.css`, cabecera del popup con el botón ojo, cambio optimista con aviso y vuelta atrás. Prueba manual: marcar un texto, recargar y verlo translúcido con el ojo tachado; desmarcar lo devuelve; el panel de progreso no cambia.
7. Editar: borrador con `.label--found` al editar un texto encontrado; guardar lo deja encontrado. Prueba manual: editar el texto de uno encontrado y guardar; sigue translúcido.
8. Servicio de recientes: `markerService.recentIcons(gameId, limit)` y `pinIcons.exists(id)`. Prueba manual: desde consola, en un juego con pines `door`, `plane`, `door` (en ese orden de creación), `recentIcons(gameId, 6)` devuelve `["door", "plane"]`; en un juego sin pines, `[]`.
9. Categoría "Recientes" en `pin-editor.js`: primera del selector, radios con su propio `name`, expandida al abrir; oculta sin pines. Prueba manual: crear pines con Avión y Puerta, abrir "Añadir pin" y ver "Recientes" arriba con Puerta y Avión; elegir Avión ahí lo marca también en "Vehículos".
10. Datos y servicio de limpiar: `mapsRepository.clearAnnotations`, `mapService.clearMap`, `clearGame`, `annotationCounts` y `gameAnnotationCounts`. Prueba manual: desde consola, `clearMap(id)` deja el mapa sin pines ni textos y no toca los de otro mapa; `clearGame(gameId)` los borra de todos sus mapas y no toca otro juego; mapas, imágenes y filtros siguen.
11. Botones en el panel de progreso: `progressHud.setClearable` y `onClear`, `pins.clear`, `labels.clear` / `count` / `onCountChange`, confirmación y refresco en `viewer-view.js`. Prueba manual: con pines y textos, desplegar el progreso, "Limpiar mapa" → confirmar → el mapa queda vacío, "0/0" y favicon normal; "Limpiar juego" vacía también los otros mapas; Cancelar no borra nada.
12. Tests y docs: `tools/acceptance/spec-14.js`; ajustar `spec-10.js` / `spec-11.js` si hace falta; actualizar `README.md` y `CLAUDE.md`. Prueba manual: `spec-08.js`, `spec-10.js`, `spec-11.js`, `spec-12.js`, `spec-13.js` y `spec-14.js` pasan con un `WP_PROFILE` vacío.

## Criterios de aceptación

- [x] Abrir `index.html` con doble clic carga la app sin errores en consola y sin peticiones de red externas.
- [x] El selector de iconos tiene 9 categorías en este orden y con estos recuentos: Por defecto 1, Localizaciones 15, Enemigos 8, Tesoros 11, Equipo 6, Misiones 10, Información 8, Viaje 6, Vehículos 9; 74 iconos, todos con etiqueta.
- [x] "Vehículos" contiene, en orden: Vehículo, Moto, Barco, Nave espacial, Tren, Avión, Helicóptero, Montura, Submarino; "Viaje" ya no contiene Vehículo, Moto ni Barco.
- [x] Los 20 `id` nuevos (`spaceship`, `train`, `plane`, `helicopter`, `mount`, `submarine`, `bridge`, `lighthouse`, `mine`, `farm`, `temple`, `ruins`, `blacksmith`, `inn`, `bank`, `merchant`, `document`, `audio-log`, `map`, `banner`) tienen glifo propio: `pinIcons.svg(id)` es distinto del de `question`.
- [x] Un pin guardado antes con `icon: "boat"` se pinta con el glifo del barco y su editor marca "Barco" dentro de "Vehículos".
- [x] Crear un pin con `spaceship` lo guarda con `icon: "spaceship"` y tras recargar se pinta con ese glifo.
- [x] El popup de un texto guardado muestra `.label-popup__found` en la cabecera, a la derecha del texto, sin texto visible, con `aria-label="Encontrado"` y `aria-pressed="false"`; la fila de abajo trae "Editar" y "Borrar".
- [x] Clic en el botón ojo de un texto pone `aria-pressed="true"`, muestra el ojo tachado, añade `.label--found` y deja la opacidad calculada de su `.label-glyph` en `0.4`; el popup sigue abierto.
- [x] Un segundo clic devuelve `aria-pressed="false"`, el ojo abierto y opacidad `1`.
- [x] Con el foco en el botón ojo del texto, Enter y Espacio alternan el estado.
- [x] Tras marcar un texto, su registro en `labels` tiene `found: true` y el mismo `createdAt`; tras recargar (F5), sigue translúcido y su popup muestra `aria-pressed="true"`.
- [x] Un texto creado con "Añadir texto" se guarda con `found: false`; uno sin campo `found` se pinta opaco con `aria-pressed="false"`.
- [x] Si `labelService.setFound` falla, aparece "No se pudo marcar el texto." y el texto y el botón vuelven al estado anterior.
- [x] Un texto encontrado mantiene la opacidad `0.4` con el ratón encima y con su popup abierto, y se puede arrastrar (cambian `x`/`y` en `labels`).
- [x] Editar un texto encontrado muestra el borrador con `.label--found`; al guardar, el registro conserva `found: true` y el texto sigue translúcido.
- [x] `labelService.setFound(id, "sí")` lanza `InvalidLabelError` y no escribe nada; con un `id` inexistente rechaza.
- [x] Marcar o desmarcar un texto no cambia las cifras del panel de progreso ni el favicon.
- [x] Con "Encontrados" apagado en el panel de progreso, un texto encontrado sigue en el mapa.
- [x] En un juego sin pines, el selector no muestra "Recientes" y tiene las 9 categorías del catálogo.
- [x] Tras crear en el juego pines con `door`, `plane`, `door`, `chest` (en ese orden), "Recientes" es la primera categoría, está expandida al abrir el selector y contiene, en orden: Cofre, Puerta, Avión.
- [x] Con 8 iconos distintos usados en el juego, "Recientes" muestra exactamente los 6 más recientes.
- [x] Los pines de otro juego no aparecen en "Recientes".
- [x] Elegir Avión en "Recientes" pone el borrador con el glifo `plane`, y el radio `plane` queda marcado en "Recientes" y en "Vehículos".
- [x] `markerService.recentIcons(gameId, 6)` devuelve ids distintos ordenados por el `createdAt` más reciente de cada uno; con un juego sin pines, `[]`.
- [x] Con el panel de progreso desplegado, en un mapa con pines o textos, se ven "Limpiar mapa" y "Limpiar juego" (`.btn--danger`) debajo de los filtros; plegado, no se ven.
- [x] En un juego sin pines ni textos no se ve ningún botón de limpiar; en un mapa vacío de un juego con pines en otro mapa, solo "Limpiar juego".
- [x] Crear el primer texto en un mapa vacío muestra "Limpiar mapa" sin recargar; borrar el último pin o texto lo oculta.
- [x] "Limpiar mapa" en un mapa con 3 pines y 2 textos abre un diálogo compacto "¿Limpiar mapa?" con "Se borrarán 3 pines y 2 textos de «<mapa>». No se puede deshacer." y el botón "Borrar".
- [x] Cancelar (o Esc) cierra el diálogo y no borra nada: `markers` y `labels` siguen igual.
- [x] Confirmar deja `markers` y `labels` sin registros de ese mapa, sin pines ni textos en el mapa, el progreso del mapa en "0/0", el favicon en `img/favicon.svg` y el aviso "Mapa limpio."; los pines y textos de otro mapa del mismo juego siguen.
- [x] "Limpiar juego" muestra "Se borrarán N pines y M textos de los K mapas de «<juego>». No se puede deshacer."; al confirmar, ningún mapa del juego tiene pines ni textos, el progreso del juego queda en "0/0" y aparece "Juego limpio."; los de otro juego siguen.
- [x] Limpiar no borra mapas, imágenes ni juegos, y conserva `hideFound` / `hidePending` del mapa.
- [x] Si el borrado falla, aparece "No se pudo limpiar el mapa." (o "…el juego.") y pines, textos y cifras siguen como antes.
- [x] Con un solo pin, el mensaje dice "1 pin" (singular); con un solo mapa, "1 mapa".
- [x] Ningún archivo de `js/ui/` usa `indexedDB`.
- [x] Fuera de `css/tokens.css` no aparece ningún color hexadecimal ni `rgb()` nuevo (glifos y ojo usan `currentColor` y tokens).
- [x] `tools/acceptance/spec-08.js`, `spec-10.js`, `spec-11.js`, `spec-12.js` y `spec-14.js` pasan con un `WP_PROFILE` vacío.

## Decisiones

- **Sí:** 20 iconos nuevos en cuatro grupos (transporte, lugares, servicios, coleccionables). Decisión del usuario sobre una propuesta; cubren huecos frecuentes en juegos de mundo abierto y ciencia ficción.
- **Sí:** categoría nueva "Vehículos", la última. Decisión del usuario; "Viaje" mezclaba vehículos con puertas y portales.
- **Sí:** mover `vehicle`, `motorcycle` y `boat` sin cambiar su `id`. Los pines guardados siguen igual; sin migración.
- **No:** dejar todo en "Viaje". Pasaba de 9 a 15 iconos de dos tipos distintos.
- **Sí:** lugares, servicios y coleccionables dentro de Localizaciones, Misiones y Tesoros. Decisión del usuario; el selector no crece en categorías.
- **No:** una categoría por grupo (12 en total). Más ruido en el selector para pocos iconos por categoría.
- **Sí:** "Montura" en lugar de "Caballo". Sirve para cualquier animal montable.
- **Sí:** textos encontrados con el botón ojo del popup, igual que los pines. Decisión del usuario; mismo gesto en los dos elementos.
- **No:** casilla "Encontrado" en el editor de texto. Marcar exigiría abrir el editor y guardar.
- **Sí:** mismo token `--pin-found-opacity` (0,4) para textos. Decisión del usuario; aspecto coherente y un solo valor que ajustar.
- **No:** token propio para textos.
- **Sí:** los textos no cuentan en el progreso ni en el favicon. Decisión del usuario; son anotaciones, y así SPEC 12 y SPEC 13 no cambian.
- **Sí:** los filtros Pendientes / Encontrados siguen siendo solo de pines. Decisión del usuario; menos alcance.
- **Sí:** cambio optimista con vuelta atrás y aviso. Mismo trato que `markerService.setFound` (SPEC 09).
- **Sí:** sin migración; `found` ausente vale `false`. Los textos de SPEC 10/11 siguen sirviendo tal cual.
- **Sí:** una sola spec para iconos y textos encontrados. Las dos piezas son pequeñas e independientes; el plan las separa en pasos propios.
- **Sí:** "Recientes" como enmienda de esta spec, no una SPEC 15. Decisión del usuario, avisado de la regla de specs nuevas.
- **Sí:** últimos usados (orden por `createdAt`), no los más usados por frecuencia. Decisión del usuario; sin datos nuevos ni migración, y se adapta al momento del juego.
- **No:** contador de usos persistido. Datos nuevos y no baja al borrar.
- **Sí:** por juego, como "Último usado". Decisión del usuario; cada juego tiene sus iconos habituales.
- **No:** lista global de todos los juegos.
- **Sí:** 6 iconos en una categoría "Recientes" arriba del selector, expandida. Decisión del usuario.
- **No:** fila de accesos directos fuera del selector. Más cambios en el panel de pin.
- **Sí:** título "Recientes", no "Más usados". El orden es por uso reciente, no por frecuencia; el título no debe prometer otra cosa.
- **Sí:** radios de "Recientes" en otro grupo. Con el mismo `name`, el navegador solo marca uno y el icono actual no se vería en las dos categorías.
- **Sí:** "Limpiar mapa" y "Limpiar juego" como enmienda 2 de esta spec. Decisión del usuario.
- **Sí:** los dos botones, mapa y juego. Decisión del usuario.
- **Sí:** en el panel de progreso, debajo de los filtros, solo desplegado. Propuesta del usuario; el panel ya trata los pines del mapa y del juego, y plegado no se pulsa por error.
- **No:** en el panel lateral o en los controles de vista. Más a mano, más riesgo de pulsarlo sin querer.
- **Sí:** `dialog.confirm` compacto con recuento. Decisión del usuario; dice exactamente qué se pierde.
- **No:** escribir el nombre para confirmar. Más seguro, pero lento para una app personal.
- **Sí:** los filtros del mapa se conservan. Decisión del usuario; son preferencias de vista, no anotaciones.
- **Sí:** una sola transacción sobre `markers` y `labels`. Un fallo a medias dejaría el mapa medio limpio.
- **Sí:** botón oculto si no hay nada que borrar. No ofrece acciones vacías.
- **Sí:** cifras leídas de IndexedDB al pulsar. Las capas solo conocen el mapa abierto, y "Limpiar juego" necesita los textos de los otros mapas.
- **No:** deshacer o papelera. No hay copia de los datos; el mensaje lo avisa ("No se puede deshacer.").

## Riesgos

| Riesgo | Mitigación |
| --- | --- |
| Glifos nuevos ilegibles a 20 px o parecidos entre sí (Templo / Santuario, Mapa / Documento, Avión / Nave) | Siluetas distintas por diseño; revisión manual en el selector y en un pin en cada paso de glifos. |
| `spec-08.js` falla por los recuentos del selector | Se ajusta en los pasos 1 y 4 junto con el cambio del catálogo. |
| La cabecera nueva del popup del texto rompe criterios de `spec-10.js` / `spec-11.js` | Se conservan las clases `.label-popup__text`, `.label-popup__edit` y `.label-popup__delete`; el paso 8 ajusta lo que haga falta. |
| Respuesta de `setFound` tras desmontar el visor | Comprobar `alive` antes de pintar o avisar, como en SPEC 09. |
| La opacidad no se aplica al contorno del texto | Va en `.label-glyph`, que contiene texto y contorno (`-webkit-text-stroke`). Criterio con la opacidad calculada. |
| "Recientes" cambia los recuentos y la categoría inicial que comprueba `spec-08.js` | El paso 10 ajusta `spec-08.js` para contar solo las categorías del catálogo. |
| Limpiar por error y perder el trabajo de un juego | Botones solo con el panel desplegado, confirmación con el recuento y "No se puede deshacer."; botón de confirmar en magenta. |
| La visibilidad de "Limpiar juego" necesita los textos de los otros mapas | Se leen una vez al montar, como `otherMaps` del progreso (SPEC 12), y se suman a los del mapa abierto en vivo. |
| Un pin con el popup abierto o en arrastre al limpiar | Se cierra el popup antes de `clear()`; las respuestas de `move` / `setFound` tras borrar comprueban que el elemento sigue en la capa. |
| Un juego con muchos pines hace lenta la apertura del panel | Una sola lectura por índice `gameId`, igual que `lastStyle`; se pueden pedir los dos en paralelo. |
| Pulsar el ojo cierra el popup o llega al mapa | `L.DomEvent.disableClickPropagation` en el contenido del popup, como el ojo del pin; criterio de popup abierto tras el clic. |

## Qué **no** entra en esta spec

- Textos en el progreso, en el favicon o en los filtros.
- Filtros por categoría de icono.
- Buscador de iconos.
- "Más usados" por frecuencia, favoritos fijados o recientes globales.
- Deshacer una limpieza o papelera; limpiar solo pines, solo textos o solo encontrados; limpiar desde la biblioteca.
- Iconos del usuario o importados.
- Renombrar o reordenar iconos y categorías existentes (salvo los tres vehículos).
- Marcar varios textos a la vez o al crearlos.

Cada una de estas, si llega, va en su propia spec.
