<div align="center">

<img src="img/favicon.svg" alt="" width="72" height="72">

# WAYPOINT

**Tu mapa, tu 100 %.**
Sigue tu progreso en videojuegos marcando pines y textos sobre las imágenes de sus mapas.

![Vanilla JS](https://img.shields.io/badge/vanilla-JS-f7df1e?style=flat-square&logo=javascript&logoColor=black)
![Sin build](https://img.shields.io/badge/sin_build-doble_clic-00f5ff?style=flat-square)
![Offline](https://img.shields.io/badge/100%25-offline-00ff88?style=flat-square)
![Chrome / Edge](https://img.shields.io/badge/Chrome%20%7C%20Edge-soportado-ff006e?style=flat-square&logo=googlechrome&logoColor=white)
![Leaflet](https://img.shields.io/badge/Leaflet-1.9.4-199900?style=flat-square&logo=leaflet&logoColor=white)

[![Descargar](https://img.shields.io/badge/Descargar-ZIP-2ea44f?style=for-the-badge&logo=github&logoColor=white)](https://github.com/saulolo/waypoint/archive/refs/heads/main.zip)
[![Invítame una Poción](https://img.shields.io/badge/Inv%C3%ADtame%20una-Poci%C3%B3n-003087?style=for-the-badge&logo=paypal&logoColor=white)](https://paypal.me/sauloloDev)

[Funciones](#-funciones) · [Inicio rápido](#-inicio-rápido) · [Controles](#️-controles) · [Guía](#-guía-completa) · [Invítame una Poción](#-invítame-una-poción) · [Autor](#-autor)

<img src="docs/screenshots/visor.png" alt="Visor de Waypoint: mapa de un continente con pines, textos, selector de mapas y panel de progreso" width="100%">

</div>

---

## ¿Qué es Waypoint?

Los mapas interactivos de los juegos grandes están en webs llenas de anuncios, solo para los juegos populares y sin tu progreso.
**Waypoint** es tu propio mapa interactivo, para **cualquier juego**: cargas la imagen del mapa, pones pines donde hay cofres, jefes o secretos, y los vas marcando como **encontrados** hasta llegar al **100 %**.

- **Tus mapas**: cualquier imagen JPG, PNG o WebP, aunque sea enorme.
- **Pines y textos**: 74 iconos pixel art, 8 colores, notas y rótulos.
- **Progreso**: marca lo encontrado y mira el porcentaje del mapa y del juego.
- **Privado y sin conexión**: todo vive en tu navegador. Sin cuentas, sin servidor, sin internet.
- **Estética arcade**: neón, letra pixel y scanlines.

---

## ✨ Funciones

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>Una carpeta por juego</h3>
      Crea tus juegos con su portada (archivo, arrastrar o <kbd>Ctrl</kbd>+<kbd>V</kbd>). El último que usaste va primero.
      <br><br>
      <img src="docs/screenshots/inicio.png" alt="Inicio con las tarjetas de los juegos">
    </td>
    <td width="50%" valign="top">
      <h3>Biblioteca de mapas</h3>
      Arrastra varias imágenes a la vez dentro de un juego. Se guardan con su resolución original.
      <br><br>
      <img src="docs/screenshots/biblioteca.png" alt="Biblioteca con los mapas de un juego">
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>Pines con icono, color y nota</h3>
      74 iconos en 9 categorías (lugares, enemigos, tesoros, vehículos…) y una categoría <b>Recientes</b> con los 6 últimos que usaste en el juego.
      <br><br>
      <img src="docs/screenshots/editor-pin.png" alt="Panel Añadir pin con el selector de iconos y la categoría Recientes">
    </td>
    <td width="50%" valign="top">
      <h3>Encontrado / pendiente</h3>
      Un clic en el ojo del popup marca el pin como encontrado: queda translúcido y suma al progreso.
      <br><br>
      <img src="docs/screenshots/popup-pin.png" alt="Popup de un pin con nota y el botón ojo de encontrado">
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>Textos sobre el mapa</h3>
      Rótulos en letra pixel para nombrar regiones, ciudades o avisos. También se pueden marcar como encontrados.
      <br><br>
      <img src="docs/screenshots/editor-texto.png" alt="Panel Añadir texto con un rótulo rojo sobre el mapa">
    </td>
    <td width="50%" valign="top">
      <h3>Progreso estilo HUD</h3>
      Encontrados del mapa y del juego, barra de bloques, filtros Pendientes / Encontrados y <b>COMPLETADO</b> al llegar al 100 %.
      <br><br>
      <img src="docs/screenshots/mapa-espacial.png" alt="Mapa espacial con el panel de progreso desplegado">
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>Empezar de cero</h3>
      <b>Limpiar mapa</b> o <b>Limpiar juego</b> borra todos los pines y textos de una vez, con confirmación. Las imágenes quedan como las cargaste.
      <br><br>
      <img src="docs/screenshots/limpiar-juego.png" alt="Diálogo de confirmación de Limpiar juego">
    </td>
    <td width="50%" valign="top">
      <h3>Visor fluido</h3>
      <ul>
        <li>Zoom suave con la rueda, hacia el cursor</li>
        <li>Zoom con touchpad: pellizcar o deslizar con dos dedos</li>
        <li>Botón <b>1:1</b> / ajustar a la ventana</li>
        <li>Pantalla completa</li>
        <li>Selector para saltar entre los mapas del juego</li>
        <li>El favicon se pone <b>verde</b> con el mapa completado</li>
      </ul>
    </td>
  </tr>
</table>

> Las capturas usan mapas y portadas de demostración generados para este README; no son de ningún juego real.

---

## 🚀 Inicio rápido

1. **Descarga** el proyecto (`Code → Download ZIP`) o clónalo:
   ```bash
   git clone https://github.com/saulolo/waypoint.git
   ```
2. **Abre** `index.html` con doble clic en **Chrome** o **Edge**.
   Si se abre con otro navegador: clic derecho → *Abrir con* → Chrome o Edge.
3. **Crea un juego**, entra en él y **arrastra** las imágenes de sus mapas.

Eso es todo: sin instalar nada, sin servidor y sin internet.

> [!NOTE]
> Firefox y Safari no están soportados.

---

## ⌨️ Controles

| Acción | Cómo |
| --- | --- |
| Zoom | Rueda del ratón (hacia el cursor), touchpad (pellizcar o deslizar con dos dedos), botones **+ / −** o doble clic |
| Mover el mapa | Arrastrar |
| Añadir pin / texto | Botones **pin +** y **T +**, abajo a la derecha |
| Colocar el borrador | Arrastrarlo o hacer clic en el mapa |
| Mover un pin o texto | Mantener pulsado y arrastrar (se guarda al soltar) |
| Ver / editar / borrar | Clic en el pin o texto → popup |
| Marcar encontrado | Botón ojo del popup |
| Tamaño real / ajustar | Botón **1:1** |
| Pantalla completa | Botón de pantalla completa (salir: el mismo botón o <kbd>Esc</kbd>) |
| Cerrar paneles, popups y diálogos | <kbd>Esc</kbd> |
| Volver | **← Mapas**, **← Juegos** o el botón atrás del navegador |

---

## 📖 Guía completa

<details>
<summary><b>Juegos (inicio)</b></summary>

El inicio muestra una tarjeta por juego, tipo carátula. Los mapas siempre están dentro de un juego.

- **Crear juego**: botón *Crear juego*. El nombre es obligatorio (hasta 100 caracteres, puede repetirse) y la portada es opcional.
- **Portada**: elige un archivo (*Elegir imagen*), arrastra una imagen al diálogo o pégala con <kbd>Ctrl</kbd>+<kbd>V</kbd>. Verás una vista previa antes de guardar y puedes quitarla con *Quitar*.
  - Para pegar desde internet: clic derecho en la imagen → *Copiar imagen* (no «Copiar dirección de la imagen») y <kbd>Ctrl</kbd>+<kbd>V</kbd> en el diálogo.
  - Formatos: JPG, PNG y WebP. Se guarda una versión reducida (lado mayor 600 px).
  - Sin portada, la tarjeta muestra un recuadro neón con la inicial del nombre.
- **Orden**: el último juego usado va primero. Abrir un juego o uno de sus mapas cuenta como usarlo.
- **Renombrar**, **cambiar portada** y **borrar**: iconos en la esquina de la tarjeta. Borrar un juego **borra también todos sus mapas**, pide confirmación y no se puede deshacer.
- La dirección de un juego (`#/game/<id>`) es estable: recargar (F5) reabre el mismo juego.

</details>

<details>
<summary><b>Mapas de un juego</b></summary>

- **Cargar mapas**: botón *Cargar mapas* o arrastra las imágenes sobre la ventana. Puedes cargar varias a la vez.
- **Formatos**: JPG, PNG y WebP. Los demás archivos se saltan con un aviso.
- **Imágenes muy grandes** (más de 16384 px de lado o más de 100 MB): se pregunta antes de guardarlas, porque pueden ir lentas.
- **Nombre**: por defecto el del archivo sin extensión. **Orden**: alfabético.
- **Renombrar** (lápiz) y **borrar** (papelera) desde la tarjeta. Borrar pide confirmación.

</details>

<details>
<summary><b>Visor</b></summary>

- **Panel lateral** (arriba a la izquierda): **← Mapas**, el juego y el mapa. Empieza plegado; la pestaña **▶** lo abre.
  - **Selector de mapas**: con 2 o más mapas en el juego, la lista de mapas (miniatura y nombre) para saltar de uno a otro sin volver a la biblioteca.
- **Zoom**: rueda (3 clics doblan el tamaño), touchpad, **+ / −** o doble clic. Desde 1/4 del "mapa entero" hasta 4× el tamaño real.
- **Arrastrar** mueve el mapa; siempre queda un trozo visible para no perderlo.
- **Botones de vista** (abajo a la derecha): añadir texto, añadir pin, pantalla completa y **1:1 / ajustar**.
- **Pantalla completa**: solo el mapa, los botones y el progreso. Se sale con el mismo botón o <kbd>Esc</kbd>.
- Con **reducir movimiento** activado en el sistema, nada se anima.

</details>

<details>
<summary><b>Pines</b></summary>

Marcas con icono, color, nombre y nota, en el sitio exacto de la imagen. No cambian de tamaño en pantalla con el zoom.

- **Añadir**: botón **pin +**. Cae un borrador en una zona libre del mapa (nunca encima de otro pin).
  - **Nombre** (hasta 60) y **Nota** (hasta 500, varias líneas). Sin nombre, se usa el del icono.
  - **Color**: dorado, blanco, negro, rojo, naranja, verde, cian o violeta.
  - **Icono**: 74 iconos en 9 categorías plegables (Por defecto, Localizaciones, Enemigos, Tesoros, Equipo, Misiones, Información, Viaje y Vehículos), con nave espacial, tren, avión, helicóptero, montura, submarino, puente, faro, mina, templo, ruinas, herrero, posada, banco, mercader, documento, grabación, mapa, estandarte y más. **Tamaño**: 20–64 px.
  - **Recientes**: la primera categoría, con los 6 últimos iconos distintos que usaste en el juego. El icono elegido se marca también en su categoría.
  - **Último usado**: el borrador cae con el icono y el color del último pin del juego.
  - **Guardar** lo deja en el mapa; **Cancelar** o <kbd>Esc</kbd> lo descartan.
- **Ver**: pasa el ratón para ver el nombre; clic para el popup con nota, ojo, *Editar* y *Borrar*.
- **Encontrado**: el ojo del popup lo marca; el pin queda translúcido. Otro clic lo devuelve a pendiente.
- **Mover**: mantén pulsado y arrastra; se guarda al soltar.
- **Editar**: cambia nombre, nota, icono, color, tamaño y posición. No cambia si está encontrado.
- **Borrar**: desde el popup, con confirmación.

</details>

<details>
<summary><b>Textos</b></summary>

Rótulos en letra pixel con contorno y sin fondo, para nombrar regiones, ciudades o ríos.

- **Añadir**: botón **T +**. **Texto** (obligatorio, hasta 40), **Nota** (opcional, se ve al pasar el ratón y en el popup), **color** (los 8 de los pines) y **tamaño** (8–32 px).
- **Encontrado**: el mismo ojo que los pines; el texto queda translúcido. Los textos **no** cuentan en el progreso ni los ocultan los filtros.
- **Mover**, **editar** y **borrar**: igual que los pines.

</details>

<details>
<summary><b>Progreso, filtros y limpiar</b></summary>

Panel tipo HUD arriba a la derecha, **plegado** al entrar (una píldora con "encontrados/total" del mapa). Púlsalo para desplegarlo:

- **Mapa** y **Juego**: encontrados / total, porcentaje y barra de 20 bloques. Con todos encontrados: **COMPLETADO** en verde neón, y el favicon de la pestaña también se pone verde.
- **Filtros**: **Pendientes** y **Encontrados** muestran u ocultan los pines de cada tipo. Se guardan por mapa.
- **Limpiar mapa** / **Limpiar juego**: borran todos los pines y textos del mapa abierto o de todos los mapas del juego.
  - Piden confirmación con el recuento ("Se borrarán 3 pines y 2 textos de «Mapa»") y **no se puede deshacer**.
  - No tocan las imágenes, los mapas ni los filtros.
  - Solo aparecen si hay algo que borrar.

</details>

---

## 🔒 Tus datos

Todo se guarda **en tu navegador** (IndexedDB), en tu equipo. **No se sube nada a ningún sitio.**

- Pines y textos ocupan muy poco (unos cientos de bytes cada uno); lo que más ocupa son las imágenes de los mapas.
- **Borrar los datos de navegación** de Chrome/Edge (cookies y datos de sitios) **borra tus juegos, mapas, pines y textos**. Aún no hay exportar/importar copias de seguridad.
- Los datos son **de ese navegador y ese perfil**. Una ventana de incógnito no los ve.
- Puedes **mover o renombrar la carpeta** del proyecto sin perder nada.

---

## 🛠️ Cómo está hecho

- **HTML, CSS y JavaScript sin frameworks ni build.** Se abre desde el disco (`file://`), así que usa scripts clásicos en lugar de ES modules.
- **Capas**: `ui → services → data`, con IndexedDB solo en `data/`.
- **[Leaflet](https://leafletjs.com/) 1.9.4** para el visor, con zoom de rueda propio.
- **Todo local**: Leaflet y las fuentes van copiados en `vendor/`; nada de CDN.
- **Desarrollo guiado por specs**: cada función nace en una especificación de [`specs/`](specs/) y tiene su prueba de aceptación en `tools/acceptance/`, que se ejecuta en Chrome headless con `tools/cdp-eval.mjs`.

La documentación técnica está en [`CLAUDE.md`](CLAUDE.md).

<details>
<summary><b>Estado del proyecto</b></summary>

- [x] Biblioteca de mapas con IndexedDB (SPEC 01)
- [x] Tema arcade retro: neón, letra pixel y scanlines (SPEC 02)
- [x] Carpetas de juegos con portada (SPEC 03)
- [x] Zoom fluido con rueda y touchpad (SPEC 04)
- [x] Panel lateral del visor (SPEC 05)
- [x] Controles de vista: 1:1 y pantalla completa (SPEC 06)
- [x] Selector de mapas (SPEC 07)
- [x] Pines en el mapa (SPEC 08)
- [x] Pines encontrados y filtros (SPEC 09)
- [x] Textos en el mapa (SPEC 10)
- [x] Editar pines y textos (SPEC 11)
- [x] Panel de progreso (SPEC 12)
- [x] Favicon retro que se pone verde al completar (SPEC 13)
- [x] Más iconos, textos encontrados, Recientes y Limpiar (SPEC 14)
- [ ] Exportar / importar copias de seguridad
- [ ] Filtros por categoría de icono
- [ ] Rutas entre puntos
- [ ] Teselas para imágenes gigantes

</details>

<details>
<summary><b>Estructura del proyecto</b></summary>

```text
waypoint/
├── index.html     # Punto de entrada (doble clic)
├── css/           # Estilos (colores en tokens.css, efectos arcade en effects.css)
├── js/            # Código de la app: core, data, services, ui
├── img/           # Favicon pixel art (normal y mapa completado)
├── vendor/        # Leaflet 1.9.4 y fuentes, para funcionar sin internet
├── specs/         # Especificación de cada función
├── tools/         # Chrome headless (cdp-eval.mjs) y pruebas de aceptación
└── docs/          # Capturas y logo de este README
```

</details>

<details>
<summary><b>Arquitectura</b></summary>

```mermaid
flowchart LR
    APP["app.js"] --> R["core/router.js"]
    R --> V["ui/ (vistas)<br>juegos · biblioteca · visor"]
    V --> S["services/<br>juegos · mapas · pines · textos"]
    S --> D["data/<br>repositorios"]
    D --> IDB[("IndexedDB<br>games · maps · images<br>markers · labels")]
    V --> L["Leaflet 1.9.4"]
```

Cada capa solo usa la de abajo: la UI nunca toca IndexedDB y `data/` nunca toca el DOM.

</details>

<details>
<summary><b>Flujo de trabajo (SDD) y commits</b></summary>

El proyecto sigue *Spec-Driven Development*:

1. Cada función se define en `specs/NN-slug.md` (objetivo, alcance, plan, criterios de aceptación).
2. Cuando la spec está **Aprobada**, se implementa paso a paso en la rama `spec-NN-slug`.
3. Se pasan las pruebas de aceptación, la spec pasa a **Implementado** y la rama se fusiona en `main`.

Los commits usan un emoji y un tipo, con la spec como referencia:

```text
✨feat(SPEC-14): add new pin icons, found texts, recent icons and map/game clearing
```

Tipos: `✨feat`, `🐛fix`, `📝docs`, `♻️refactor`, `💄style`, `🚀build`, `🔧config`, `🧪test`, `⚡️perf`, `👷ci`.

</details>

---

## 🙏 Créditos y contacto

- [Leaflet](https://leafletjs.com/) 1.9.4 — BSD-2-Clause (`vendor/leaflet/LICENSE`).
- [Press Start 2P](https://github.com/google/fonts/tree/main/ofl/pressstart2p) — SIL Open Font License 1.1 (`vendor/fonts/press-start-2p/OFL.txt`).
- [JetBrains Mono](https://github.com/JetBrains/JetBrainsMono) — SIL Open Font License 1.1 (`vendor/fonts/jetbrains-mono/OFL.txt`).
- Iconos, favicon y mapas de demostración: dibujados para Waypoint.
- Inspirado en los mapas interactivos de la comunidad gamer, pero para cualquier juego y con tu progreso.

Waypoint está hecho por [Saul Echeverri](https://github.com/saulolo). Si quieres escribirme:

- GitHub: [github.com/saulolo](https://github.com/saulolo)
- Correo electrónico: [saulolo@gmail.com](mailto:saulolo@gmail.com)
- LinkedIn: [linkedin.com/in/saul-echeverri-duque](https://www.linkedin.com/in/saul-echeverri-duque/)

---

## 🧪 Invítame una Poción

Waypoint es gratis y lo seguirá siendo. Sin anuncios, sin cuentas y sin cofres de pago.

Eso sí: dibujar 74 iconos pixel art, pelearse con el zoom de Leaflet hasta que la rueda fuera suave, conseguir que un pin no cayera encima de otro y escribir 14 specs con sus pruebas dejó a este desarrollador con el HP en rojo.

Si Waypoint te ayudó a llegar al 100 % y quieres devolverle algo de vida, puedes invitarme un café (o una Poción, que en la tienda del último pueblo sale más cara):

- **Desde Colombia:** Bancolombia, cuenta de ahorros n.º `23015881151` (Saul Echeverri)
- **Desde otros países:** [paypal.me/sauloloDev](https://paypal.me/sauloloDev)

Es totalmente voluntario. Si no puedes o no quieres, igual eres bienvenido: compártelo, reporta errores o simplemente úsalo para completar tus juegos. Eso también cuenta como XPoción.

---

## 👤 Autor

<p align="center">
  <img src="docs/logo-saul.png" width="96" alt="Logo personal de Saul Echeverri"><br>
  <strong>Saul Echeverri Duque (Saulolo)</strong><br>
  <sub>Desarrollador de software y gamer</sub>
</p>

<p align="center">
  <a href="https://github.com/saulolo"><img src="https://img.shields.io/badge/GitHub-saulolo-181717?style=flat-square&logo=github&logoColor=white" alt="GitHub saulolo"></a>
  <a href="mailto:saulolo@gmail.com"><img src="https://img.shields.io/badge/Correo-saulolo%40gmail.com-EA4335?style=flat-square&logo=gmail&logoColor=white" alt="Correo saulolo@gmail.com"></a>
  <a href="https://www.linkedin.com/in/saul-echeverri-duque"><img src="https://img.shields.io/badge/LinkedIn-saul--echeverri--duque-0A66C2?style=flat-square" alt="LinkedIn saul-echeverri-duque"></a>
</p>

¡Hola! Soy Saul. De día escribo código; de noche, cuando el trabajo lo permite, sigo subiendo de nivel en algún RPG. Y en cada juego grande me pasaba lo mismo: el mapa interactivo estaba en una web llena de anuncios, no existía para el juego que yo jugaba o no recordaba qué cofres ya había abierto. Así nació Waypoint.

Hacer que una app funcione con doble clic, sin servidor ni internet, resultó ser su propia mazmorra: módulos que no cargan desde `file://`, imágenes de mapas más grandes que la pantalla, un zoom que había que reescribir y IndexedDB guardándolo todo en el navegador. Cada piso se subió igual que en el trabajo: entendiendo el problema, probando y sin rendirse.

**Formación**

- Ingeniero de Software (Universidad de Antioquia y SENA, Colombia).

**Trayectoria**

Más de 7 años desarrollando microservicios con Java, Spring Boot y Angular, programando desde 2019:

- [IAS Software](https://www.ias.com.co/): Desarrollador de Software Full Stack
- [Cidenet](https://cidenet.net/): Analista de Desarrollo
- Convertic: Analista de Desarrollo

¿Encontraste un error o tienes una idea para un pin nuevo? Abre un *issue* en este repositorio. Y si quieres hablar de código o de juegos, escríbeme: las dos conversaciones me gustan igual.

---

## ⚖️ Aviso legal

Waypoint no incluye mapas, portadas ni arte de ningún juego: las capturas de este README usan imágenes de demostración generadas por código. Los mapas que cargues se quedan en tu navegador y no se comparten con nadie. Cada juego y su arte pertenecen a sus dueños; Waypoint no tiene relación con ninguna compañía de videojuegos.

## 📄 Metadatos del documento

| Campo | Valor |
| :---- | :---- |
| Título | Waypoint — Tu mapa, tu 100 % |
| Autor | Saul Echeverri (Saulolo) |
| Funciones | SPEC 01 a SPEC 14 |
| Última actualización | Diciembre de 2026 |
| Notas | Guía técnica en [CLAUDE.md](CLAUDE.md). Especificaciones en [specs/](specs/). |

---

<p align="center">
  Hecho con ❤️ y muchas horas buscando cofres por <strong>Saulolo</strong><br>
  saulolo@gmail.com
</p>

<p align="center">
  <img src="docs/logo-saul.png" width="48" align="middle" alt="Logo personal de Saul Echeverri">
</p>
