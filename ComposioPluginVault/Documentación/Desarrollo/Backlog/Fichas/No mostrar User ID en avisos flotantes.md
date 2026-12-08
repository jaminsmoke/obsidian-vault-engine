---
estado: Por hacer
prioridad: Baja
area: Seguridad
tipo: Seguridad
esfuerzo: S
orden: 160
creado: 2026-12-08
depende_de: []
propuesta: P13
origen: Revisión seguridad Composio 2026-12-08
cssclasses:
  - backlog
---

# No mostrar User ID en avisos flotantes

## Contexto / Problema

> [!info] Situación actual
> «Ver los User ID del proyecto» muestra en un Notice de 8 segundos los `user_id` y `displayName` de todas las cuentas del proyecto (`src/ui/settings.ts:384-413`). El `displayName` puede incluir nombre o correo.
>
> **Hoy en el código**
> La acción «Ver los User ID del proyecto» usa `listConnectedAccounts({ projectWide: true })` (`src/api/composio.ts:346-372`) y muestra los resultados con `new Notice(…, 8000)` (`src/ui/settings.ts:406`). Ya existe un `ConfirmActionModal` que sirve de modelo (`src/ui/modals.ts:73-119`).

## Por qué importa

> [!warning] Impacto
> Un Notice es visible en capturas de pantalla y grabaciones, y puede exponer datos personales. Es el punto S9 de la revisión.

## Propuesta

> [!tip] Qué haremos
> Mostrar esos datos en un modal con lista seleccionable y botón para copiar, en lugar de un Notice.
>
> **Diseño propuesto**
> - `UserIdPickerModal` en `src/ui/modals.ts`: lista de `user_id` agrupados, con el número de apps y el `displayName` oculto hasta pulsar «Mostrar». Cada fila tiene «Usar» (rellena el campo) y «Copiar».
> - Función pura `groupUserIds(cuentas)` con tests.
> - Ningún camino del plugin vuelve a mostrar `user_id` o `displayName` en un `Notice`.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] La búsqueda de User ID abre un modal con los IDs encontrados.
> - [ ] Elegir uno lo rellena en el campo `user_id`.
> - [ ] El `displayName` no se muestra por defecto en el modal.
> - [ ] Una búsqueda sin cuentas lo dice dentro del modal.
> - [ ] Test de `groupUserIds` con varios `user_id`, cuentas deshabilitadas y nombres vacíos.

## Plan / Tareas

> [!abstract] Pasos
> <!-- Pasos de implementación, en orden. -->
>
> - [ ] Escribir `groupUserIds` y su test.
> - [ ] Crear `UserIdPickerModal` en `src/ui/modals.ts`.
> - [ ] Sustituir el `Notice` de `settings.ts:384-413` por el modal y rellenar el campo al elegir.
> - [ ] Buscar con `rg 'Notice\(.*(user|id)'` otros avisos que muestren identificadores.
> - [ ] Probar a mano con varias cuentas.

## Verificación

> [!success] Antes de cerrar
> - [ ] Tests pasan
> - [ ] Build OK
> - [ ] Probado en Obsidian
> - [ ] Docs / changelog actualizados
> - [ ] Revisión de seguridad (si aplica)

## Documentación / Enlaces

> [!note] Enlaces
> - Obsidian: [`Modal`](https://docs.obsidian.md/Reference/TypeScript+API/Modal) y [`Notice`](https://docs.obsidian.md/Reference/TypeScript+API/Notice)
> - [[Seguridad]]
> - Relacionada: [[Cuentas conectadas y Desconectar todo en Ajustes]] (reutiliza este selector).

## Implementación

> [!example]- Rellenar al terminar
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
>
> ### Resumen de lo implementado
>
> ### Archivos / commits / PR
>
> ### Decisiones y desviaciones
>
> ### Pendiente / seguimiento
>
> ### Fecha de cierre y versión
