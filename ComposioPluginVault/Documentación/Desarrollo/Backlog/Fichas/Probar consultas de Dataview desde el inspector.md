---
estado: Por hacer
prioridad: Media
area: Workflows
tipo: Mejora
esfuerzo: S
orden: 485
creado: 2026-12-09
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
> - [ ] El botón ejecuta la consulta actual sin lanzar el workflow.
> - [ ] `TABLE`/`TASK` se ven como tabla y `LIST` como lista.
> - [ ] Un error de sintaxis o de consentimiento se muestra en el formulario.
> - [ ] El botón se deshabilita durante la consulta.
> - [ ] No se altera la traza ni el snapshot del workflow.
> - [ ] `bun test`, `bun run build` y `bun run lint` pasan.
> - [ ] Probado en Obsidian con una consulta real.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Añadir el botón y el contenedor de vista previa al formulario.
> - [ ] Ejecutar la consulta con los valores actuales.
> - [ ] Reutilizar el render de salida para tabla/lista.
> - [ ] Gestionar errores y estado de carga.
> - [ ] Verificar en Obsidian y publicar con P64.

## Verificación

> [!success] Antes de cerrar
> - [ ] Se prueba una consulta `TABLE`, una `LIST` y una `TASK`.
> - [ ] Un error no rompe el inspector.
> - [ ] Build, lint y tests en verde.
> - [ ] Release 0.5.53 publicada.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Backlog/Fichas/Nuevas integraciones de Dataview y Templater|P63]] — revisión padre.
> - [[Documentación/Desarrollo/Backlog/Fichas/Editar consultas de Dataview desde el inspector|P59]] — formulario base.
> - [[Documentación/Desarrollo/Backlog/Fichas/Opciones de formulario desde Dataview|P64]] — misma release.
> - [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]].

## Implementación

> [!example]- Rellenar al terminar
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
