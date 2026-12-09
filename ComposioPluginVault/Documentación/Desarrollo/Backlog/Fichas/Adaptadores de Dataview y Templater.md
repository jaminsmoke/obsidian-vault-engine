---
estado: Hecho
prioridad: Media
area: Workflows
tipo: Mejora
esfuerzo: M
orden: 425
creado: 2026-12-09
cerrado: 2026-12-09
depende_de:
  - "[[Integraciones opcionales con plugins de Obsidian]]"
  - "[[Evaluar Dataview y Templater frente a hacerlo nosotros]]"
propuesta: P53
origen: Piloto de Dataview tras la evaluación P55; Templater se aparca
cssclasses:
  - backlog
---

# Adaptador de Dataview (piloto)

## Contexto / Problema

> [!info] Situación actual
> P52 dejó detección, consentimiento y acceso a Complementos; P54, instalación asistida experimental. Falta el primer uso real.
>
> La evaluación [[Documentación/Desarrollo/Backlog/Fichas/Evaluar Dataview y Templater frente a hacerlo nosotros|P55]] concluyó: **Dataview compensa**, porque reproduce DQL, índice, expresiones y enlaces es mucho más caro; **Templater se aparca**, porque clonar su lenguaje y ejecución de JavaScript no es viable y una plantilla nativa simple cubre lo básico.

## Por qué importa

> [!warning] Impacto
> - Hoy no se pueden usar notas de la bóveda como entrada de un workflow.
> - Sin un piloto real no sabremos si Dataview se usa o solo añade dependencia.
> - El consentimiento de P52 no sirve todavía para nada visible.

## Propuesta

> [!tip] Qué haremos
> - Adaptador `src/integrations/dataview.ts` sobre `app.plugins.plugins.dataview.api`.
> - Nodo de workflow `dataview` con `query` (LIST/TABLE), `limit` y salida de filas normalizadas.
> - Solo si el usuario dio opt-in y Dataview está habilitado.
> - Si falta, la consulta es inválida o no hay permiso: error claro en ese nodo, no en toda la ejecución.
> - Tests con un `dv` simulado; sin instalar nada real.
>
> Templater queda aparcado. Si aparece una necesidad de plantillas, se plantea una plantilla nativa simple antes que un adaptador.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] `dataview.ts` tiene test hermano con `dv` simulado.
> - [x] Un nodo sin Dataview/opt-in muestra un error local.
> - [x] Una consulta LIST/TABLE devuelve filas normalizadas y respeta `limit`.
> - [x] El nodo se documenta en `docs/workflows.md`.
> - [x] `bun test`, `bun run build` y `bun run lint` pasan.
> - [x] Se decide mantener o retirar el piloto tras medir su uso.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Definir la forma de filas (`dv.query` y `dv.pages`).
> - [x] Implementar y probar el adaptador.
> - [x] Añadir el nodo `dataview` al parser y a la librería.
> - [x] Documentar el nodo y el requisito de opt-in.
> - [x] Verificar y decidir continuidad. Se mantiene: es el primer integración real y el coste lo asume Dataview.

## Verificación

> [!success] Antes de cerrar
> - [x] Sin Dataview no hay errores globales: el fallo se queda en el nodo.
> - [x] Con opt-in y Dataview habilitado, la consulta funciona.
> - [x] Build y lint en verde.
> - [x] Release publicada.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Backlog/Fichas/Evaluar Dataview y Templater frente a hacerlo nosotros|P55]].
> - [[Documentación/Desarrollo/Backlog/Fichas/Integraciones opcionales con plugins de Obsidian|P52]].
> - [[Documentación/Desarrollo/Backlog/Fichas/Instalación asistida de plugins recomendados|P54]].

## Implementación

> [!example]- Cierre 2026-12-09 — 0.5.49
> **Adaptador.** `src/integrations/dataview.ts` lee `app.plugins.plugins.dataview.api`, exige `integrations.dataview === true` y el plugin habilitado, ejecuta `tryQuery` (o `query`) y normaliza el resultado a filas JSON:
> - `TABLE` → una fila por resultado, cabeceras como claves (incluida `File`); enlaces como ruta y fechas Luxon como ISO.
> - `LIST` → filas `{ value }`.
> - `limit` por defecto 100, máximo 2000; datos anidados con tope de profundidad y protección contra ciclos.
> - Cualquier error de permisos, plugin o consulta se lanza como error del nodo, con mensaje propio.
>
> **Nodo.** `dataview` en `types.ts`/`parse.ts`/`library.ts`, con `query` obligatoria y `limit` opcional. El motor lo ejecuta en `run.ts`; el controlador le pasa la nota del workflow como origen para resolver rutas relativas. El inspector muestra `query` y `limit`; la tarjeta resume la consulta.
>
> **Docs.** `docs/workflows.md` documenta el nodo y el opt-in.
>
> **Verificación real.** Con Dataview 0.5.68 en esta bóveda, `TABLE file.mtime FROM "…/Fichas" LIMIT 1` devuelve `type: table`, cabeceras `["File", "file.mtime"]`, enlace con `.path` y fecha Luxon con `toISO()`; coincide con la normalización implementada.
>
> **Pruebas.** 617 pass, 0 fail, 2147 expectativas, 75 archivos. `bun run build` y `bun run lint` en verde. `main.js` 477.0 kb.
>
> **Prueba real de extremo a extremo.** Workflow `start → dataview → return` ejecutado desde el controlador con Dataview 0.5.68 y el build nuevo: los tres nodos `done`, `count: 2`, y salida `[{ File: "…Fichas/….md", "file.mtime": "2026-12-08T18:56:29.303+01:00" }, …]`. La prueba descubrió y corrigió un bug: `tryQuery` debía llamarse con el `this` de la API real, no con un envoltorio. Hay test de regresión.
>
> **Continuidad.** Se mantiene. Templater sigue aparcado; si aparece una necesidad de plantillas, se hará una plantilla nativa simple.
