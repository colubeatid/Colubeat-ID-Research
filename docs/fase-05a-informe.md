# Colubeat — Fase 05A · Sistema visual e inventario de recursos

Fecha: 12 de diciembre de 2026. Base: commit `27f2754` (Phase 04) más los cambios de esta fase.

## 1. Resumen

La web ya tenía una identidad bastante coherente. Lo que fallaba era el mantenimiento y algunos detalles de calidad:

- **Las variables se repetían en cada página.** Las 7 páginas tenían su propio bloque `:root`, con los mismos valores copiados. Ahora están en un solo archivo, `tokens.css`, que todas las páginas cargan.
- **Las duraciones de las transiciones estaban dispersas.** Había 50 combinaciones distintas (.2s, .25s, .3s, .35s, .4s, .45s, .5s, .6s…). Ahora se usan tres velocidades: `--t-fast` (.25s), `--t` (.35s) y `--t-slow` (.5s). He cambiado 91 declaraciones.
- **Había animaciones continuas.** El destello del botón Subscribe se repetía cada 4–7 s sin fin; ahora se ve **una vez** al cargar. El "bob" de las tarjetas flotantes del hero de compañía ya no se mueve. El latido de "TODAY" en la línea temporal es ahora un anillo quieto.
- **Quedaban colores fuera de la paleta** en estilos antiguos de las fichas (verde fosforito, azul y naranja intensos). Ahora usan la paleta.
- **Los gráficos se recortaban en las páginas de compañía.** La diapositiva 3/18/85 de TIC (Investor Day), el mapa de data centers de TIC y la portada con cifras de Rayonier se cortaban y oscurecían. Ahora se ven enteros, con su proporción, sin zoom y sin oscurecer.
- **Contraste sobre fotos.** El texto centrado del hero de compañía bajaba a 2,7:1 sobre zonas claras de la foto. He añadido una sombra suave solo detrás de ese texto, y ahora queda siempre por encima de 4,5:1.
- **Tamaño táctil.** Los enlaces del footer y los enlaces editoriales medían 19–23 px de alto. Ahora miden al menos 24 px (WCAG 2.2, 2.5.8).
- **Sistema de imágenes.** He añadido campos opcionales para separar la imagen limpia de la portada con título, y para la procedencia de cada imagen. Con solo `image`, todo sigue funcionando igual.

Las composiciones aprobadas no cambian. La comparación píxel a píxel antes/después de las 8 páginas solo muestra diferencias en estos puntos:

- los gráficos que antes se recortaban;
- la sombra del hero de compañía;
- unos píxeles más de alto en los enlaces;
- y, en las capturas de página completa, imágenes de carga diferida que unas veces llegan a pintarse y otras no.

## 2. Tokens: colores

| Token | Valor | Uso | Contraste sobre `--bg` |
|---|---|---|---|
| `--bg-0` | #0d0907 | footer, texto sobre botones dorados | — |
| `--bg` | #140f0c | fondo de página | — |
| `--bg-2` | #1b1410 | bandas (suscripción) | — |
| `--surface` / `--surface-2` | #221913 / #2c211a | fondos de imagen, hover | — |
| `--text` | #f1e8db | titulares, texto principal | 15,7:1 |
| `--text-2` | #cdbfae | descripciones | 10,6:1 |
| `--muted` | #9a8a7b | metadatos, fechas | 5,7:1 (AA) |
| `--ember` | #e0b05c | acento: enlaces, categorías, detalles | 9,6:1 |
| `--ember-deep` / `--ember-glow` | #9c6d26 / rgba | degradado y halo del botón Subscribe | — |
| `--amber` | #e9b872 | etiquetas "New" | — |
| `--line` / `--line-strong` | rgba ivory .10 / .20 | divisorias | — |
| `--up` / `--down` | #6cc08b / #e0705f | ganancia / pérdida registradas | 8,7:1 / 6,0:1 |
| `--holding` | #9fb59a | posición Holding | 8,7:1 |
| `--neutral` | = `--muted` | Sold, No position, Closed | 5,7:1 |
| `--iris` / `--plum` | #a49dff / #1c1420 | tonos decorativos de la banda de suscripción | — |

**No hay paletas duplicadas.** Los colores sueltos que siguen en el CSS son variaciones de transparencia de estos mismos tonos (sombras, velos), salvo los tres que he corregido. **La paleta de los gráficos de research es otra (clara) y no se toca:** `tokens.css` lo indica en su cabecera.

## 3. Tokens: tipografía, espacio y movimiento

**Tipografía:**
- **Familias:** sin cambios.
  - `--serif` (Crimson Pro): titulares, nombres de compañías y títulos de publicaciones.
  - `--sans` (Mona Sans): navegación, metadatos y texto.
  - `--script` (Caveat): solo notas manuscritas.
- **Pesos en uso:** 300 en los titulares serif, 500 y 600 en sans, y 700 solo en los botones.

**Escala, una medida por función:**

| Token | Valor | Función |
|---|---|---|
| `--fs-meta` | 12 px, mayúsculas, `--ls-meta` .1em | etiquetas, fechas, categorías |
| `--fs-small` | 13 px | letra pequeña, datos |
| `--fs-body` | 15 px | descripciones |
| `--fs-lead` | 17 px | entradillas |
| `--fs-title-sm` | clamp(22, 1.9vw, 26) | una publicación o compañía dentro de una cuadrícula |
| `--fs-title` | clamp(34, 3.2vw, 44) | la publicación protagonista de una página |
| `--fs-page` | clamp(42, 4vw, 52) | h1 de Companies e Insights |

Antes había 67 tamaños distintos. Muchos eran el mismo papel con valores parecidos: por ejemplo, los títulos en cuadrícula iban de 21–24, 22–25, 22–26 o 23–26 px según la sección. Ahora usan el mismo token:
- Latest Research
- Explore Insights
- Companies I follow
- el índice de Accounting Required
- los titulares protagonistas de Home e Insights

**Diferencias que mantengo a propósito, porque responden a la jerarquía:**
- el titular del hero de la Home (40–54 px) y el del hero de compañía (40–74 px);
- Discover Colubeat (24–29 px, una selección);
- los nombres en las fichas de Companies (24–28 px, una biblioteca);
- los títulos de capítulo (34–52 px).

**Espacio:** escala `--s-1` … `--s-9`: 4, 8, 12, 16, 24, 32, 48, 72 y 96 px. Ya la usan los componentes de las fases 02–04. Los espacios antiguos de About, Notebook y Skin in the game no los he cambiado, para no tocar composiciones aprobadas.

**Movimiento:** `--t-fast`, `--t`, `--t-slow` y `--ease`. `prefers-reduced-motion` está centralizado en `tokens.css`.

**Ancho y esquinas:** `--max` 1200 px, `--gutter`, `--r` 3 px (botones), `--r-img` 2 px (imágenes).

## 4. Botones y enlaces: tres niveles

Ya existían. Los he dejado documentados y sin variantes nuevas:

1. **Acción principal — `.cta`.** Dorado con degradado: Subscribe. El destello ahora aparece una sola vez.
2. **Acción secundaria — `.btn`.** Borde dorado fino: "Latest research" y "The thesis" en el hero de compañía.
3. **Enlace editorial — `.more`, `.link`, `.cta-read`, `.al-go`.** Texto de 12 px en mayúsculas, con una flecha dorada que se desplaza al pasar el ratón: Read article, Explore company, Read on Substack…

**El foco es el mismo en todas las páginas** (contorno dorado de 2 px), y `tokens.css` lo define por defecto para cualquier elemento interactivo.

## 5. Sistema de imágenes

Hay cuatro tipos de recurso, todos con campos **opcionales** en `data.js`, válidos para una compañía, una actualización o un insight:

| Campo | Para qué |
|---|---|
| `image` | El recurso actual. Basta por sí solo, como hasta ahora. |
| `webImage` | **Article/Company image limpia**, sin título ni firma. Si existe, la web la muestra en lugar de `image`. |
| `socialImage` | **Publication cover** con título, para las previsualizaciones de enlaces. Si no existe, se usa `image`. Ya está conectado a `companyMeta`. |
| `imageFit: "contain"` | **Research graphic**: entero, sin recorte, sin zoom y sin oscurecer. Ahora también en los capítulos y en la línea temporal. |
| `imageFocus` | Qué parte de la foto conservar al recortar: `"left"`, `"right"`, `"top"`, `"bottom"` o `"30% 50%"`. |
| `imageAlt` | Descripción, cuando la imagen tiene información. |
| `imageCredit` | Crédito o procedencia ("Photo: …"). |
| `imageKind` | `"photo"`, `"illustration"`, `"reconstruction"` o `"graphic"`. Las ilustraciones y las reconstrucciones (IA o de artista) se rotulan discretamente donde aparecen en grande, para que nunca pasen por fotografías reales. |

**Funciones nuevas en `data.js`:**
- `imageOf(x, uso)` devuelve la imagen correcta (web o social), cómo encajarla (cover o contain), el encuadre, el texto alternativo y la nota de procedencia.
- `companyImage(t)` es la imagen de la compañía. La usan Companies, Companies I follow, el hero de compañía, los capítulos sin imagen propia y Skin in the game.

**Compatibilidad:**
- Ningún registro necesita cambios.
- Una portada limpia se guarda como un archivo nuevo al lado del original, que nunca se sobrescribe.
- Si una sola imagen sirve para todo, basta con `image`.
- Las variantes cinematic y Research Canvas del hero de la Home no cambian.

**Proporciones por contexto (las aprobadas):**

| Contexto | Proporción |
|---|---|
| Companies y Companies I follow | 16:9 |
| Latest Research | 16:9 |
| Explore Insights | 16:10 |
| Featured Insights | 2:1 |
| Discover Colubeat | 1:1 (16:10 en móvil) |
| Heroes cinematográficos | fluidos |
| Capítulos | la proporción de la propia imagen, entre 0,75 y 2,2 para las fotos, y exacta para los gráficos |

## 6. Optimización y carga

- **Las imágenes de GEO Agent y del artículo de €197M/€375M no están rotas.** Las he comprobado en el navegador: cargan con su tamaño real (2848 px) y sin errores HTTP. En las capturas de página completa salen vacías porque usan carga diferida (`loading="lazy"`) y la captura se toma antes de que el navegador las pida. No es un problema real.
- **Sí hay una imagen rota de verdad:** `images/bunzl/bunzlfy25.webp` no existe en el repositorio. La actualización FY2025 de Bunzl la enlaza, así que hoy se ve rota en la página de Bunzl.
- **Peso:** 13 archivos pasan de 1 MB y algunos de 2 MB (`barge.webp`, `PoolQ2.webp`). En Vercel no se notan, porque el optimizador de imágenes (`/_vercel/image`) sirve versiones redimensionadas en WebP según el hueco (`srcset` y `sizes` ya están en todos los componentes). En local se cargan los originales. Recomiendo re-exportar estos archivos a menos de 600 KB en la fase 05B, conservando los originales fuera de la web.
- **Dimensiones reservadas:** todas las imágenes nuevas de las fases 02–04 llevan `width`/`height` o `aspect-ratio`, así que no hay saltos durante la carga. Las principales (hero) llevan `fetchpriority="high"` y el resto `loading="lazy"`.

## 7. Inventario de imágenes

Está completo en **`docs/inventario-imagenes.csv`**: 65 recursos, con archivo, tamaño, proporción, peso, dónde aparecen, texto incrustado, tipo, decisión, prioridad y nota.

| Decisión | Recursos |
|---|---|
| Mantener | 31 (+1 sin uso: el hero antiguo) |
| Reutilizar / crear versión limpia | 15 |
| Necesita revisión editorial | 10 |
| Necesita nueva imagen | 3 (AMRZ, CHE, Bunzl FY25 que falta) |
| Optimizar (resolución) | 3 (BSR 600 px, BQE 864 px, portada de Accounting 600 px) |
| Optimizar (peso) | 2 |

**Prioridad alta: imágenes de compañía visibles en Home, Companies y heroes.**
- **Con título, firma o logo incrustado:** TIC (`tic/TICQ1`, "TIC SOLUTIONS NYSE: TIC"), Haitian (firma "Colubeat Investment Desk"), Amrize (portada "AMRIZE Investment thesis"), Chemed (lema y logo), Rayonier (logo, que además se corta en las fichas: "RAYONIE"), FRP (portada "FRP Holdings") y Eurofins (logotipo como imagen de compañía).
- **Resolución baja:** BSR y BQE.

**A revisar editorialmente:**
- Diapositivas que parecen material de la propia compañía y necesitan confirmar uso y crédito: Pool Q1/Q2 y Eurofins 9M.
- Logotipos usados como portada.
- Una foto vertical (ALX Q2) que se recorta mucho en miniatura.
- La composición de FRPH (proporción 2,88).

**Procedencia:** no puedo determinar desde aquí qué imágenes son fotografías reales y cuáles son ilustraciones o reconstrucciones generadas. Varias parecen fotorrealistas. Cuando lo confirméis, basta con añadir `imageKind` a cada una: la web las rotulará sola.

**No he sustituido ni generado ninguna imagen,** como pedíais: las nuevas se aprueban en la fase 05B.

## 8. Textos que necesitan revisión editorial

**Ninguna compañía tiene todavía `cardDescription`.** Todas las fichas usan el `summary`, que es el extracto de la tesis, no una descripción del negocio. En cambio, 16 de las 18 compañías ya tienen un texto "About" de 50–80 palabras en `companyPages`, que describe el negocio con tu voz. Faltan MSA y 3828.HK. Podría ser la base de las nuevas descripciones de ficha, una vez revisado.

### Companies: descripciones de las fichas

| Ticker | Compañía | De dónde sale el texto | Caracteres | Cortada en la ficha | Qué revisar |
|---|---|---|---|---|---|
| AMRZ | Amrize Ltd | summary (extracto de la tesis) | 131 | Sí | usa el extracto de la tesis, no una descripción de la compañía; cortada con “…” a las 3 líneas |
| HOM.U | BSR Real Estate Investment Trust | summary (extracto de la tesis) | 258 | Sí | usa el extracto de la tesis, no una descripción de la compañía; cortada con “…” a las 3 líneas; empieza como un titular |
| RYN | Rayonier Inc | summary (extracto de la tesis) | 111 | No | usa el extracto de la tesis, no una descripción de la compañía; empieza como un titular |
| USLM | United States Lime & Minerals | summary (extracto de la tesis) | 104 | No | usa el extracto de la tesis, no una descripción de la compañía |
| BQE | BQE Waters | summary (extracto de la tesis) | 142 | Sí | usa el extracto de la tesis, no una descripción de la compañía; cortada con “…” a las 3 líneas |
| HAE | HAEMONETICS Corp | summary (extracto de la tesis) | 174 | Sí | usa el extracto de la tesis, no una descripción de la compañía; cortada con “…” a las 3 líneas |
| CHE | CHEMED Corporation | summary (extracto de la tesis) | 177 | Sí | usa el extracto de la tesis, no una descripción de la compañía; cortada con “…” a las 3 líneas |
| TIC | TIC Solutions | summary (extracto de la tesis) | 151 | Sí | usa el extracto de la tesis, no una descripción de la compañía; cortada con “…” a las 3 líneas; empieza como un titular |
| ALX | Alexander's | summary (extracto de la tesis) | 115 | No | usa el extracto de la tesis, no una descripción de la compañía |
| BZU | Buzzi SpA | summary (extracto de la tesis) | 158 | Sí | usa el extracto de la tesis, no una descripción de la compañía; cortada con “…” a las 3 líneas |
| MSA | MSA Safety Incorporated | summary (extracto de la tesis) | 126 | No | usa el extracto de la tesis, no una descripción de la compañía |
| BNZL | BUNZL plc | summary (extracto de la tesis) | 113 | No | usa el extracto de la tesis, no una descripción de la compañía |
| VRE | Veris Residential | summary (extracto de la tesis) | 98 | No | usa el extracto de la tesis, no una descripción de la compañía |
| ERF | Eurofins Scientific | summary (extracto de la tesis) | 139 | Sí | usa el extracto de la tesis, no una descripción de la compañía; cortada con “…” a las 3 líneas |
| POOL | POOL Corporation | summary (extracto de la tesis) | 253 | Sí | usa el extracto de la tesis, no una descripción de la compañía; cortada con “…” a las 3 líneas |
| FRPH | FRP Holdings | summary (extracto de la tesis) | 139 | Sí | usa el extracto de la tesis, no una descripción de la compañía; cortada con “…” a las 3 líneas |
| 3828.HK | MING FAI International | summary (extracto de la tesis) | 90 | No | usa el extracto de la tesis, no una descripción de la compañía; empieza como un titular |
| 1882.HK | Haitian International Holdings | summary (extracto de la tesis) | 218 | Sí | usa el extracto de la tesis, no una descripción de la compañía; cortada con “…” a las 3 líneas |

### Insights: extractos

| Título | Caracteres | Cortado (página Insights) | Qué revisar |
|---|---|---|---|
| The $486 Barrel of Bourbon | 128 | No | — |
| How fast can TIC really grow? | 108 | Sí | cortado con “…” a las 2 líneas |
| I Mapped the Materials Around 25 Texas Data Centers | 0 | No | **vacío**: falta el subtítulo de Substack |
| What Happens When Buzzi's Biggest Customer Starts Making More of Its Own Cement? | 92 | Sí | cortado con “…” a las 2 líneas |
| $TIC's €197 Million Ceiling, and the €375 Million Deal That Broke It | 81 | No | — |
| Alexander's Inc.: Read the 8-K Before You Read the 10-Q | 128 | Sí | cortado con “…” a las 2 líneas |
| Is Buzzi's buyback real capital allocation, or window dressing? | 96 | Sí | cortado con “…” a las 2 líneas |
| TIC's Data Center Business, Region by Region | 149 | Sí | cortado con “…” a las 2 líneas |
| Lime, Data Centers, and Steel: Tracing How the AI Build-Out Reaches U.S. Lime & Minerals | 122 | Sí | cortado con “…” a las 2 líneas |
| The Mississippi: Buzzi's Structural Dominance in American Cement | 132 | Sí | cortado con “…” a las 2 líneas |
| The Hidden Details in TIC 10-K/A Filing | 92 | Sí | cortado con “…” a las 2 líneas |
| GEO Agent: The Part of TIC Solutions Nobody Is Pricing | 93 | Sí | cortado con “…” a las 2 líneas |
| Eurofins: What 10,000 Bad Reviews Tell Us About the IT Rollout | 78 | No | — |

**Otros textos a revisar:**
- **Nombres de compañías con mayúsculas desiguales:** "HAEMONETICS Corp", "CHEMED Corporation", "BUNZL plc", "MING FAI International", "POOL Corporation", frente a "Buzzi SpA" o "Rayonier Inc".
- **Una actualización de FRPH** se titula solo "Let's talk about".
- **Sin texto "About":** MSA y 3828.HK.

No he reescrito ningún texto.

## 9. Pruebas

| Prueba | Resultado |
|---|---|
| 8 páginas × 5 anchos (390, 768, 1024, 1440, 1920) | 0 errores de JavaScript, 0 desbordamientos horizontales, tokens cargados en todas |
| Páginas de compañía generadas (`companies/<slug>.html`) | `tokens.css` se resuelve bien gracias a `<base href="/">` |
| Contraste de los tokens sobre el fondo | todos ≥ 4,5:1 (`--muted` 5,7:1) |
| Contraste sobre fotos reales (peor 5 % de píxeles detrás del texto) | Home cinematic: 4,7–13,2:1. Hero de compañía: antes de 2,7 a 3,6:1, ahora de 4,7 a 5,7:1 (TIC, Haitian, Buzzi). Posición: 4,7–5,7:1 |
| Tamaño táctil en móvil (≥ 24 px) | antes 9–23 enlaces pequeños por página; ahora 0 |
| Foco con teclado | contorno dorado de 2 px en todas las páginas |
| Movimiento reducido | todas las animaciones y transiciones se desactivan (`tokens.css`) |
| Imágenes que fallan al cargar | 0 en TIC tras recorrer la página. Falta 1 archivo en el repositorio (Bunzl FY25) |

## 10. Limitaciones y decisiones técnicas

- **El CSS de cada página sigue dentro de su HTML.** Solo he sacado lo común (tokens, foco, movimiento reducido y tamaño táctil). Sacar también los componentes a un archivo compartido sería una reestructuración mayor, con riesgo de romper composiciones aprobadas. Se puede hacer más adelante, página a página.
- **Los espacios de About, Notebook y Skin in the game** usan valores propios. No los he forzado a la escala nueva para no cambiar páginas aprobadas.
- **El desplazamiento lento de citas en About** (`drift`, 70 s, continuo) sigue igual. Es la composición aprobada de esa página y no es un brillo. Si queréis, lo detengo.
- **Las imágenes con más de 1 MB** solo se pueden optimizar re-exportándolas. Lo dejo para la fase 05B, junto con las sustituciones.
- **`portfolio.html` y el `build.mjs` de la raíz** siguen en GitHub y conviene borrarlos. Vercel usa `scripts/build.mjs`.
