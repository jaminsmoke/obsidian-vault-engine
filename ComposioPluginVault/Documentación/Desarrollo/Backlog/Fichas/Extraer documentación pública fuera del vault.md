---
estado: Por hacer
prioridad: Media
area: Documentación
tipo: Mejora
esfuerzo: M
orden: 320
creado: 2026-12-08
depende_de:
  - "[[Inventario y frontera de docs públicas vs internas]]"
propuesta: P34
origen: Mezcla vault interno / docs públicas en GitHub tras 0.5.30
cssclasses:
  - backlog
---

# Extraer documentación pública fuera del vault

## Contexto / Problema

> [!info] Situación actual
> Tras [[Inventario y frontera de docs públicas vs internas]], el canónico público debe vivir fuera del vault (p. ej. `docs/` en la raíz del repo) para community.obsidian.md, README y GitHub. Hoy el README apunta a `ComposioPluginVault/Documentación/…` y las capturas están bajo el vault; el resto interno sigue trackeado junto a lo de usuario.

## Por qué importa

> [!warning] Impacto
> Sin migración, el inventario no cambia lo que ve un visitante del repo ni lo que se enlaza desde la página del plugin. Separar reduce ruido en GitHub, aclara qué se mantiene para usuarios y deja el vault como documentación/sandbox interno.

## Propuesta

> [!tip] Qué haremos
> Crear `docs/` en la raíz del repo con el alcance cerrado por [[Inventario y frontera de docs públicas vs internas|P33]]:
> - `usage` ← Panel y uso
> - `security` ← Seguridad
> - `community` ← comunidad.md
> - `release-notes.md` (+ actualizar `scripts/release-notes.ts`)
> - `images/` ← las 5 PNG de `Desarrollo/images/`
> - índice corto `docs/README.md` (opcional)
>
> Actualizar README(es) para enlazar `docs/` (y corregir las rutas rotas a `Documentación/images/`). En el vault, el índice apunta a `docs/` para lo público o deja stubs. **No** se deja de trackear el vault ni el catálogo Conexiones en este ítem.
>
> **Fuera de alcance (cerrado en P33)**
> - Sacar el vault entero de git / `git rm --cached` masivo.
> - Sync automático vault → `docs/`.
> - Reescribir o mover el catálogo `Desarrollo/Conexiones/` (~1796 fichas).
> - Mover backlog, Marcos de revisión, Agents, Paneles, Workspaces.
> - i18n completa de todas las guías (v1: EN en rutas `docs/` + textos ES ya existentes en README/comunidad).

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] Existe la carpeta pública en el repo con el contenido acordado en P33.
> - [ ] README.md y README.es.md enlazan a esa carpeta (no al vault) para uso/seguridad/comunidad.
> - [ ] Capturas usadas por el README viven fuera del vault (o se referencian desde la nueva ruta).
> - [ ] `comunidad` / textos community.obsidian.md tienen canónico público claro.
> - [ ] Release notes siguen publicándose en GitHub Releases sin romper el workflow.
> - [ ] El vault conserva o enlaza lo interno; no hay doble fuente contradictoria para lo público.
> - [ ] `.gitignore` / archivos trackeados alineados con la decisión de P33 sobre lo interno.

## Plan / Tareas

> [!abstract] Pasos
>
> - [x] Esperar el inventario y decisiones de [[Inventario y frontera de docs públicas vs internas]].
> - [ ] Crear `docs/` y migrar usage / security / community / release-notes / images.
> - [ ] Actualizar README(es) (enlaces + capturas) e índice del vault.
> - [ ] Actualizar `scripts/release-notes.ts` a `docs/release-notes.md`.
> - [ ] No tocar tracking masivo del vault (decisión P33).
> - [ ] Comprobar enlaces en el repo y que la bóveda de desarrollo sigue usable.

## Verificación

> [!success] Antes de cerrar
> - [ ] Tests pasan (si no hay cambio de código, N/A)
> - [ ] Build OK (N/A si solo docs)
> - [ ] Enlaces README y docs públicas resuelven en el repo
> - [ ] Docs / changelog actualizados si el pase merita nota de release
> - [ ] Revisión rápida: ninguna nota pública nueva con secretos o entorno local

## Documentación / Enlaces

> [!note] Enlaces
> - **Depende de:** [[Inventario y frontera de docs públicas vs internas]] (P33)
> - Relacionadas: [[Revisión masiva de documentación]], [[Quitar detalles del entorno local de Seguridad]]
> - Obsidian community: textos en `comunidad.md` (hoy bajo el vault)

## Implementación

> [!example]- Rellenar al terminar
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
