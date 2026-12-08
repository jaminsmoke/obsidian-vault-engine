---
estado: En curso
prioridad: Media
area: Workflows
tipo: Mejora
esfuerzo: L
orden: 220
creado: 2026-12-08
depende_de:
  - "[[Extensión .workflow para workflows]]"
  - "[[Parametrizar workflows desde las notas]]"
  - "[[Llamar a un workflow desde otro Canvas]]"
propuesta: P19
origen: Diseño workflows propios 2026-12-08
cssclasses:
  - backlog
---

# Work page: página de herramienta con workflows

> [!note] Arranque 2026-12-08
> En curso tras cerrar `.workflow` (0.5.15). Primer paso: fijar extensión/modelo provisionales, registrar `.workpage` y una vista mínima (lista de workflows + ejecutar) sin migrar aún el panel markdown. Sale en **0.5.16** como prototipo; la ficha **sigue En curso**.
>
> **Decisiones provisionales**
> - Nombre: **Work page** (se puede renombrar luego).
> - Extensión: **`.workpage`**.
> - Formato actual: JSON con `composioWorkpageVersion`, `title`, `description` opcional y `workflows[]`. **A valorar en una release siguiente:** si el documento debe ser HTML (con CSS/JS o TS) u otro formato más presentable, en lugar de JSON puro.
> - La Base sigue en `.base` hermano del paquete; la work page solo la referencia.
> - Las notas `composio` sueltas y los paneles `.md` no se tocan en este paso.

## Contexto / Problema

> [!info] Situación actual
> Hoy una «herramienta» compuesta se reparte entre archivos `.workflow` en `Workflows/`, paneles markdown con bloques `composio-workflow` y notas con bloques `composio` sueltos (`src/workflows/ui/card.ts`, `src/blocks/`). No hay un documento que diga «estos workflows juntos forman esta herramienta» ni que separe visualmente lo que es el flujo de lo que es la página.
>
> **Hoy en el código**
> - El panel/nota embebe un workflow con `composio-workflow` (tipo `view`) y opcionalmente una Base (`WorkflowBaseEmbed`).
> - Los bloques markdown (`value`, `list`, `table`…) son independientes del grafo del workflow.
> - Organizar varias salidas o varios flujos de una misma herramienta obliga a varias notas o a mezclar bloques y paneles sin un contenedor tipado.

## Por qué importa

> [!warning] Impacto
> Sin un contenedor propio cuesta saber qué elementos visuales pertenecen al workflow y cuáles a la página (texto, bloques sueltos, resultados). Un tipo de documento dedicado mejora la organización visual, deja claro el límite entre «página de herramienta» y «flujo», y prepara el terreno para editar/agrupar varios `.workflow` como una sola herramienta.

## Propuesta

> [!tip] Qué haremos
> - Crear un **tipo de documento propio** del plugin (extensión a definir; nombre provisional **work page**) para lo que hoy son paneles/páginas alrededor de workflows.
> - En esa página se juntan los **workflows completos** que forman una herramienta (no bloques sueltos como en una nota markdown normal).
> - Distinguir en la UI y en el modelo: elementos del workflow vs. elementos de la página (etiquetas, layout, resultados embebidos).
> - Coordinar con [[Extensión .workflow para workflows]]: la work page referencia archivos `.workflow`, no Canvas genéricos.
>
> **Diseño propuesto**
> - Extensión provisional (p. ej. `.workpage` / `.composio-page` — por decidir) registrada por el plugin con vista propia.
> - Modelo: lista ordenada de referencias a workflows (id/ruta), metadatos de la herramienta (nombre, descripción) y slots de presentación (salidas, Bases) sin mezclar nodos del grafo en el mismo archivo.
> - Migrar paneles markdown actuales que solo envuelven `composio-workflow` hacia work pages donde tenga sentido.
> - Las notas con bloques `composio` sueltos siguen existiendo; la work page no las sustituye, las complementa.

## Ideas abiertas

> [!question] Por decidir
> - **Nombre definitivo:** «work page» es provisional. Alternativas a valorar: tool page, kit, playbook, panel de herramienta, superficie…
> - **Extensión de archivo:** `.workpage` adoptada de forma provisional en el arranque; renombrable si hace falta.
> - **Formato del documento:** JSON sirve para el prototipo 0.5.16; valorar HTML (+ CSS / JS o TS) u otra arquitectura de presentación antes de cerrar la ficha.
> - ¿Una work page puede embeber también bloques markdown sueltos, o solo workflows + chrome de la página? → **Solo workflows + chrome** en el primer paso.
> - ¿La Base publicada vive dentro de la work page, al lado del `.workflow`, o sigue en un `.base` hermano? → **Sigue en `.base` hermano**; la work page la referencia.
> - ¿Hace falta un índice «herramientas» en el panel lateral del plugin? → Más adelante.
> - Orden de implementación: ¿después de estabilizar `.workflow`, o un prototipo de work page que aún apunte a `.canvas`? → **Después de `.workflow`** (ya estable en 0.5.15).

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Existe un tipo de documento del plugin que agrupa uno o más workflows de una herramienta. *(`.workpage` + vista)*
> - [x] Se distingue en la UI qué es del workflow y qué es de la página. *(kicker/título vs. tarjetas)*
> - [x] No rompe las notas con bloques `composio` sueltos ni los paneles actuales hasta migrarlos.
> - [ ] El nombre y la extensión definitivos están documentados (aunque el título de la ficha diga «work page»). *(provisional `.workpage`)*
> - [x] Hay al menos un ejemplo migrado o creado en la bóveda de desarrollo. *(`Herramienta.workpage`)*
> - [x] Tests de parseo/apertura del documento nuevo.

## Plan / Tareas

> [!abstract] Pasos
>
> - [x] Acordar nombre, extensión y modelo de datos (provisional en nota de arranque).
> - [x] Esperar o alinear con [[Extensión .workflow para workflows]].
> - [x] Registrar la extensión y una vista mínima (lista de workflows + ejecutar).
> - [ ] Separar layout de página vs. estado/salida del workflow. *(chrome de página vs. tarjetas de workflow ya separado en la vista mínima)*
> - [ ] Migración opcional desde notas `composio-workflow`.
> - [ ] Docs en [[Panel y uso]] / [[Workflows en Canvas]] (o documento sucesor).

## Verificación

> [!success] Antes de cerrar
> - [ ] Tests pasan
> - [ ] Build OK
> - [ ] Probado en Obsidian *(con la build instalada)*
> - [ ] Docs / changelog actualizados
> - [ ] Revisión de seguridad (si aplica)

## Documentación / Enlaces

> [!note] Enlaces
> **Depende de / relacionadas:** [[Extensión .workflow para workflows]], [[Parametrizar workflows desde las notas]], [[Llamar a un workflow desde otro Canvas]], [[Inspeccionar nodos y ejecuciones]], [[La Base del panel se queda cargando]], [[Modo seguro para bloques en notas no confiables]] (bloques sueltos vs. página de herramienta).
>
> - [[Panel y uso]] · [[Workflows en Canvas]]
> - Código actual de paneles: `src/workflows/ui/card.ts`, `src/workflows/ui/base-embed.ts`

## Implementación

> [!example]- En curso (paso inicial 2026-12-08)
>
> ### Resumen de lo implementado
> Extensión `.workpage`, parse/serialize, vista mínima con chrome de página + `WorkflowCard` por ref, ejemplo `Herramienta.workpage`, tests.
>
> ### Archivos / commits / PR
> - `src/workflows/workpage/format.ts`, `view.ts`
> - `src/main.ts`, `src/blocks/styles.css`
> - `test/workpage-format.test.ts`
> - `Workflows/GitHub/Repositorios sin actividad/Herramienta.workpage`
> - Release **0.5.16** (prototipo; ficha sigue En curso).
>
> ### Decisiones y desviaciones
> Nombre/extensión provisionales. JSON solo como prototipo. Reutiliza tarjetas del panel; no migra `Paneles/*.md` aún.
>
> ### Pendiente / seguimiento
> Arquitectura del formato (¿JSON vs HTML/CSS/JS|TS?), nombre definitivo, migración del panel markdown, docs, prueba en Obsidian con 0.5.16, índice en el panel lateral.
>
> ### Fecha de cierre y versión
