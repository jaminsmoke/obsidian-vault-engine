---
estado: Hecho
prioridad: Baja
area: Seguridad
tipo: Seguridad
esfuerzo: S
orden: 160
creado: 2026-12-08
completado: 2026-12-08
depende_de: []
propuesta: P13
origen: Revisión seguridad Composio 2026-12-08
cssclasses:
  - backlog
---

# No mostrar User ID en avisos flotantes

> [!success] Hecho 2026-12-08
> La búsqueda de User ID abre un modal; el `displayName` queda oculto hasta «Mostrar». Ya no se usa un Notice con identificadores.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] La búsqueda de User ID abre un modal con los IDs encontrados.
> - [x] Elegir uno lo rellena en el campo `user_id`.
> - [x] El `displayName` no se muestra por defecto en el modal.
> - [x] Una búsqueda sin cuentas lo dice dentro del modal.
> - [x] Test de `groupUserIds`.

## Implementación

> [!example]- Detalle
>
> ### Resumen
> `groupUserIds` + `UserIdPickerModal`; Ajustes deja de usar Notice con IDs/nombres.
>
> ### Archivos
> `src/core/composio/user-ids.ts`, `src/ui/modals.ts`, `src/ui/settings/connection.ts`, i18n, test.
>
> ### Versión
> 0.5.29
