---
estado: Hecho
prioridad: Baja
area: Desarrollo
tipo: Seguridad
esfuerzo: S
orden: 180
creado: 2026-12-08
completado: 2026-12-08
depende_de: []
propuesta: P15
origen: Revisión seguridad Composio 2026-12-08
cssclasses:
  - backlog
---

# Fijar versión de bun y auditar dependencias en CI

> [!success] Hecho 2026-12-08
> bun 1.4.0 fijo en CI/Release; `bun audit --audit-level=high`; Dependabot semanal. Acciones por tag (no hash).

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] CI usa una versión de bun fija.
> - [x] CI falla ante vulnerabilidades high+ (`bun audit`).
> - [x] `release.yml` y `ci.yml` usan la misma versión.
> - [x] Dependabot configurado (`bun` + `github-actions`).
> - [x] Nota en [[Documentación/Desarrollo|Desarrollo]] sobre cómo subir bun.

## Implementación

> [!example]- Detalle
>
> ### Resumen
> `bun-version: 1.4.0`, paso audit en CI, `.github/dependabot.yml`.
>
> ### Decisiones
> Acciones por etiqueta (no commit hash) en este ítem.
>
> ### Versión
> 0.5.29
