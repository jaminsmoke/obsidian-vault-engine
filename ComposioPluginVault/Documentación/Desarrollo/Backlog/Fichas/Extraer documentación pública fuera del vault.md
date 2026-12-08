---
estado: Hecho
prioridad: Media
area: Documentación
tipo: Mejora
esfuerzo: M
orden: 320
creado: 2026-12-08
cerrado: 2026-12-08
depende_de:
  - "[[Inventario y frontera de docs públicas vs internas]]"
propuesta: P34
origen: Mezcla vault interno / docs públicas en GitHub tras 0.5.30
cssclasses:
  - backlog
---

# Extraer documentación pública fuera del vault

> [!success] Hecho 2026-12-08
> Canónicos públicos en `docs/`; README(es) y release script actualizados; stubs en el vault.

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

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Existe la carpeta pública en el repo con el contenido acordado en P33.
> - [x] README.md y README.es.md enlazan a esa carpeta (no al vault) para uso/seguridad/comunidad.
> - [x] Capturas usadas por el README viven fuera del vault (o se referencian desde la nueva ruta).
> - [x] `comunidad` / textos community.obsidian.md tienen canónico público claro.
> - [x] Release notes siguen publicándose en GitHub Releases sin romper el workflow.
> - [x] El vault conserva o enlaza lo interno; no hay doble fuente contradictoria para lo público.
> - [x] `.gitignore` / archivos trackeados alineados con la decisión de P33 sobre lo interno.

## Plan / Tareas

> [!abstract] Pasos
>
> - [x] Esperar el inventario y decisiones de [[Inventario y frontera de docs públicas vs internas]].
> - [x] Crear `docs/` y migrar usage / security / community / release-notes / images.
> - [x] Actualizar README(es) (enlaces + capturas) e índice del vault.
> - [x] Actualizar `scripts/release-notes.ts` a `docs/release-notes.md`.
> - [x] No tocar tracking masivo del vault (decisión P33).
> - [x] Comprobar enlaces en el repo y que la bóveda de desarrollo sigue usable.

## Verificación

> [!success] Antes de cerrar
> - [x] Tests: `bun scripts/release-notes.ts 0.5.30` + `test/release-notes.test.ts`
> - [x] Build N/A (docs + script path)
> - [x] Enlaces README → `docs/images/` y `docs/README.md`
> - [x] Docs: índice vault + ficha cerrada; nota de release en el próximo bump si hace falta
> - [x] Sin secretos/entorno local en `docs/`

## Documentación / Enlaces

> [!note] Enlaces
> - **Depende de:** [[Inventario y frontera de docs públicas vs internas]] (P33)
> - Relacionadas: [[Revisión masiva de documentación]], [[Quitar detalles del entorno local de Seguridad]]
> - Público: [`docs/`](https://github.com/jaminsmoke/obsidian-composio-tools/tree/main/docs)

## Implementación

> [!example]- Cierre 2026-12-08
>
> ### Resumen de lo implementado
> Carpeta `docs/` con `usage.md`, `security.md`, `community.md`, `release-notes.md`, `images/` (5 PNG) y `README.md`. README(es) apuntan ahí. Stubs en el vault para wikilinks. `scripts/release-notes.ts` lee `docs/release-notes.md`.
>
> ### Archivos / commits / PR
> Migración en este commit de P34.
>
> ### Decisiones y desviaciones
> - **Imágenes:** canónico público en `docs/images/`; se **conserva** la copia en `Desarrollo/images/` para sandbox/fixtures (`workpage` banner). No es doble fuente de texto: solo assets compartidos.
> - Sin `git rm --cached` del vault (P33).
>
> ### Pendiente / seguimiento
> Ítem futuro opcional: dejar de trackear `Desarrollo/Conexiones/`. Mencionar `docs/` en release notes del próximo bump.
>
> ### Fecha de cierre y versión
> 2026-12-08 · sin bump (docs)
