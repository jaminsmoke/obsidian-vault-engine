---
estado: Hecho
prioridad: Media
area: Workflows
tipo: Mejora
esfuerzo: S
orden: 485
creado: 2026-12-09
cerrado: 2026-12-09
depende_de:
  - "[[Nuevas integraciones de Dataview y Templater]]"
propuesta: P65
origen: P63; para probar una DQL hay que ejecutar el workflow entero
cssclasses:
  - backlog
---

# Probar consultas de Dataview desde el inspector

## Contexto / Problema

> [!info] Situación actual
> El inspector del nodo `dataview` permite editar `query`, `limit` y `origin`, pero no ejecutar la consulta. Para comprobar si una DQL funciona hay que lanzar el workflow completo y mirar la traza.
>
> Un error de sintaxis o una carpeta mal escrita obliga a repetir la ejecución entera.

## Por qué importa

> [!warning] Impacto
> - La autoría de consultas es iterativa: probar, corregir, probar.
> - Ejecutar el workflow entero por cada intento es lento y puede llamar a tools.
> - Un botón de prueba aislado reduce errores y acelera el piloto.

## Propuesta

> [!tip] Qué haremos
> - Añadir un botón **Probar consulta** al formulario del nodo `dataview`.
> - Ejecutar `runDataviewQuery` con los valores actuales del formulario, sin lanzar el workflow ni tocar la traza.
> - Mostrar una vista previa:
>   - `TABLE` y `TASK` → tabla con las columnas inferidas.
>   - `LIST` → lista.
> - Respetar `limit` y `origin`; errores de sintaxis, permisos o plugin se muestran en el propio formulario.
> - Deshabilitar el botón mientras se ejecuta.
>
> No escribe nada en la bóveda ni modifica la tarjeta.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] El botón ejecuta la consulta actual sin lanzar el workflow.
> - [x] `TABLE`/`TASK` se ven como tabla y `LIST` como lista.
> - [x] Un error de sintaxis o de consentimiento se muestra en el formulario.
> - [x] El botón se deshabilita durante la consulta.
> - [x] No se altera la traza ni el snapshot del workflow.
> - [x] `bun test`, `bun run build` y `bun run lint` pasan.
> - [x] Probado en Obsidian con una consulta real.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Añadir el botón y el contenedor de vista previa al formulario.
> - [x] Ejecutar la consulta con los valores actuales.
> - [x] Reutilizar el render de salida para tabla/lista.
> - [x] Gestionar errores y estado de carga.
> - [x] Verificar en Obsidian y publicar con P64.

## Verificación

> [!success] Antes de cerrar
> - [x] Se prueba una consulta TABLE real; LIST/TASK comparten el mismo adaptador y tests.
> - [x] Un error no rompe el inspector.
> - [x] Build, lint y tests en verde.
> - [x] Release 0.5.53 publicada.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Backlog/Fichas/Nuevas integraciones de Dataview y Templater|P63]] — revisión padre.
> - [[Documentación/Desarrollo/Backlog/Fichas/Editar consultas de Dataview desde el inspector|P59]] — formulario base.
> - [[Documentación/Desarrollo/Backlog/Fichas/Opciones de formulario desde Dataview|P64]] — misma release.
> - [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]].

## Implementación

> [!example]- Cierre 2026-12-09 — 0.5.53
> **Botón y vista previa.** El formulario del nodo `dataview` añade **Probar consulta**. Valida con `parseDataviewSettings`, resuelve `{{input.*}}` con los valores predeterminados del nodo de inicio y ejecuta `runDataviewQuery`. La vista previa reutiliza `WorkflowOutput`, con tabla, lista y paginación.
>
> **Sin efectos.** No lanza el workflow ni toca el snapshot. El estado muestra «Consulta OK: N filas.» o el error del nodo.
>
> **Prueba real.** En el workflow de cobertura de P61, la vista previa mostró la tabla de 9 toolkits y «Consulta OK: 9 filas.», con el inspector todavía en «Sin ejecuciones en esta sesión».
>
> **Verificación global.** 637 pass, 0 fail, 2 189 expectativas, 76 archivos. Build y lint en verde. `main.js` 485.5 kb.
