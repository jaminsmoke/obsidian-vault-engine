---
estado: Por hacer
prioridad: Media
area: Workflows
tipo: Mejora
esfuerzo: M
orden: 440
creado: 2026-12-09
depende_de:
  - "[[Adaptadores de Dataview y Templater]]"
propuesta: P56
origen: Revisión de qué delegar en Dataview y qué retirar tras el MVP de P53
cssclasses:
  - backlog
---

# Consolidar la integración con Dataview

> [!success] Revisión 2026-12-09
> **No hay código propio que merezca retirarse.** Dataview cubre consultas de bóveda; nosotros cubrimos datos de Composio, el render de workflows y archivos que Dataview no indexa. Retirar los solapamientos aparentes obligaría a que rutas core dependieran de un plugin opcional, y el ahorro sería de decenas de líneas. Donde sí hay margen es en hacer el puente más útil: parámetros, origen, inspector y tareas.

## Contexto / Problema

> [!info] Situación actual
> P53 cerró el MVP: adaptador `src/integrations/dataview.ts` y nodo `dataview` con consultas `LIST`/`TABLE`, límite y errores locales. Funciona con Dataview 0.5.68, pero la consulta es estática, el origen es siempre el archivo `.workflow` y el inspector solo muestra los ajustes.
>
> La pregunta era si podíamos **borrar código nuestro** porque Dataview lo haga mejor. Se auditó todo lo que toca notas, frontmatter, tablas y búsqueda.

## Auditoría: quién hace qué

| Necesidad | Dónde está hoy | ¿Dataview puede? | Decisión |
| --- | --- | --- | --- |
| Consultar notas por tag, carpeta o frontmatter | Nodo `dataview` | Sí, DQL completo | Mantener. No tenemos un motor DQL propio que borrar: el nodo es un puente. |
| Leer el frontmatter de la nota actual (`{{frontmatter.x}}`) | `frames/base/resolve.ts` (~40 LOC) | Sí, pero con dependencia opcional | Mantener. Es core y se usa en bloques sin Dataview. |
| Construir el catálogo de 1.769 fichas de tools | `core/composio/catalog.ts` (144 LOC) | Sí, `dv.pages` con frontmatter | Mantener. Debe funcionar al arrancar y sin Dataview; dos caminos costarían más que el escaneo actual. |
| Localizar workflows `.workflow`/`.canvas` | `canvas/locator.ts` (67 LOC) | No indexa esos formatos | Mantener. |
| Ordenar y filtrar respuestas de tools | Nodos `for`, `if` y `print` | No: no son páginas de la bóveda | Mantener. |
| Pintar tablas y listas en bloques, paneles y Canvas | `appendDataTable`, `print` | Solo dentro de notas, como bloque | Mantener. Además necesitamos filas para seguir el workflow, no solo render. |
| Publicar filas en una Base | `storage/rows` | No | Mantener. |

## Veredicto sobre retirar código

> [!warning] Lo que se descarta
> - **El catálogo no se delega.** Es la única pieza grande (144 LOC), pero es core, se cachea y debe funcionar antes de que Dataview cargue su índice. Un camino alternativo con `dv.pages` añadiría código y una dependencia opcional en la ruta crítica.
> - **`resolve.ts` no se delega.** Ahorraríamos ~40 LOC y ganaríamos un fallo silencioso cuando Dataview no esté habilitado.
> - **Tablas y columnas no se delegan.** Dataview renderiza Markdown en notas; nuestros workflows necesitan datos y el Canvas/inspector necesitan DOM propio.
> - **No se retira nada en esta iteración.** Se revisará solo si el uso real muestra consultas repetidas que podamos sustituir por DQL.

## Mejoras propuestas

| # | Mejora | Valor | Esfuerzo | Nota |
| --- | --- | --- | --- | --- |
| 1 | Interpolar `{{input.*}}` en `query` | Alto | S | Permite reutilizar un workflow con otra carpeta o tag desde una work page. No usar `bindings`: hoy solo sustituye el valor completo de un argumento; aquí hace falta sustitución dentro del texto. |
| 2 | `origin` configurable | Medio | S | `origin` literal o `{{input.nota}}`; por defecto, la nota que lanza el workflow desde un panel y, si no, el `.workflow`. Hace predecibles `this` y las rutas relativas. |
| 3 | Formulario de `query`/`limit` en el inspector | Medio | S | Mismo patrón que el formulario del nodo `if`: validar, guardar en la tarjeta y recargar. |
| 4 | Soporte `TASK` | Medio | M | Aplanar las tareas agrupadas a filas (`text`, `completed`, `path`, `line`, `tags`, `due`). Útil para workflows de tareas; fuera del MVP. |
| 5 | Guarda de disponibilidad y contrato de filas | Bajo | S | Detectar API a medio cargar (`index`/`settings`) y documentar: `File`, fechas ISO, enlaces como ruta, `LIST → {value}`, cabeceras duplicadas. |
| — | `CALENDAR`, objetos Link completos, caché de consultas | — | — | Descartado por ahora: superficie sin uso demostrado. |

> [!tip] Sobre `{{item.*}}`
> Se deja fuera de esta iteración. Una consulta devuelve muchas filas y no está claro si el elemento debe filtrar la consulta, repetirla o solo interpolar un valor. Si aparece un caso real, se diseña entonces.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] `{{input.x}}` se sustituye dentro de `query` y falla si el parámetro no está declarado.
> - [ ] `origin` acepta una ruta literal o `{{input.x}}`; sin valor, usa la nota de origen.
> - [ ] El inspector permite editar `query` y `limit` y guarda en la tarjeta.
> - [ ] `TASK` devuelve filas planas y respeta `limit`, si entra en el alcance.
> - [ ] Cada punto tiene test hermano.
> - [ ] `docs/workflows.md` documenta el contrato de filas y los ejemplos nuevos.
> - [ ] `bun test`, `bun run build` y `bun run lint` pasan.
> - [ ] Release publicada.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Cerrar el alcance: mejoras 1–3 seguras; 4 opcional.
> - [ ] Implementar interpolación de `{{input.*}}` y `origin` con tests.
> - [ ] Añadir el formulario de consulta al inspector.
> - [ ] Implementar `TASK` si el alcance lo incluye.
> - [ ] Documentar contrato, límites y ejemplos.
> - [ ] Medir uso real y decidir si se retira algo.

## Verificación

> [!success] Antes de cerrar
> - [ ] Un workflow con `{{input.carpeta}}` genera la consulta esperada.
> - [ ] Un panel lanzado desde una nota usa esa nota como `this`.
> - [ ] Sin Dataview o sin opt-in, el error sigue siendo local al nodo.
> - [ ] Build, lint y tests en verde.
> - [ ] Release publicada.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Backlog/Fichas/Adaptadores de Dataview y Templater|P53]] — MVP del adaptador y nodo.
> - [[Documentación/Desarrollo/Backlog/Fichas/Evaluar Dataview y Templater frente a hacerlo nosotros|P55]] — por qué Dataview sí y Templater no.
> - [[Documentación/Desarrollo/Backlog/Fichas/Integraciones opcionales con plugins de Obsidian|P52]] — consentimiento.
> - [[Documentación/Desarrollo/Backlog/Fichas/Instalación asistida de plugins recomendados|P54]] — instalación.
> - [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]].

## Implementación

> [!example]- Revisión 2026-12-09
> Auditoría hecha sin cambios de código. Se descarta retirar piezas core y se priorizan las mejoras 1–3. La implementación queda pendiente en esta ficha.
