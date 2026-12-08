---
estado: Hecho
prioridad: Baja
area: Documentación
tipo: Seguridad
esfuerzo: S
orden: 170
creado: 2026-12-08
completado: 2026-12-08
depende_de: []
propuesta: P14
origen: Revisión seguridad Composio 2026-12-08
cssclasses:
  - backlog
---

# Quitar detalles del entorno local de Seguridad

> [!success] Hecho 2026-12-08
> Sección «MCP y certificado» fuera de `Seguridad.md` y de `Panel y uso.md`; detalle en `Privado/` (gitignored). Historial git sin reescribir.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] `Seguridad.md` no menciona puertos, certificados ni rutas locales del autor.
> - [x] La información movida sigue disponible en una nota privada.
> - [x] `git grep` no encuentra `27124` / `opencode` fuera de esta ficha histórica.
> - [x] `git check-ignore` confirma que la nota privada no se rastrea.

## Implementación

> [!example]- Detalle
>
> ### Resumen
> Contenido local en `ComposioPluginVault/Privado/Entorno local.md` (ignorado). `Seguridad.md` y `Panel y uso.md` quedan genéricos.
>
> ### Decisiones
> No reescribir historial git (riesgo bajo; sin secretos).
>
> ### Versión
> 0.5.29
