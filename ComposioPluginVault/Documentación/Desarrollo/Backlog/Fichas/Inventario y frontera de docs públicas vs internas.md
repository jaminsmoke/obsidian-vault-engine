---
estado: Hecho
prioridad: Media
area: Documentación
tipo: Investigación
esfuerzo: S
orden: 310
creado: 2026-12-08
cerrado: 2026-12-08
depende_de: []
propuesta: P33
origen: Mezcla vault interno / docs públicas en GitHub tras 0.5.30
cssclasses:
  - backlog
---

# Inventario y frontera de docs públicas vs internas

> [!success] Hecho 2026-12-08
> Inventario por zona, destino `docs/`, alcance de P34 cerrado. El catálogo Conexiones (~1796) y el backlog se quedan internos y trackeados por ahora.

## Contexto / Problema

> [!info] Situación actual
> El vault `ComposioPluginVault/` concentra uso, desarrollo, backlog, catálogo de tools, seguridad, `release-notes` y capturas. Git trackea ~1860 archivos bajo `Documentación/`. Lo público de producto son sobre todo `README.md` / `README.es.md`, pero el README **enlaza al vault** y las capturas viven en `ComposioPluginVault/Documentación/images/`. `Privado/` ya está en `.gitignore`; el resto interno (backlog, Agents, Desarrollo, fichas de Conexiones) se publica en el repo como si fuera documentación de usuario.

## Por qué importa

> [!warning] Impacto
> Quien abre el repo en GitHub ve backlog, hallazgos de API y notas de desarrollo mezclados con guías de uso. La ficha de community.obsidian.md y el README no tienen un canónico claro fuera del vault. Antes de mover carpetas hace falta acordar qué es público, qué es interno y qué debe dejar de trackearse.

## Propuesta

> [!tip] Qué haremos
> Inventario por zona del vault (y README / comunidad / release-notes) con etiqueta **público** / **interno** / **privado**. Decidir el destino canónico de lo público (propuesta de partida: carpeta `docs/` en la raíz del repo, no bajo `src/`). Dejar por escrito la frontera y las preguntas abiertas que alimentan [[Extraer documentación pública fuera del vault]].

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Hay una tabla o nota de inventario: ruta → público / interno / privado, con destino propuesto.
> - [x] Queda decidido el nombre/ruta de la carpeta pública en el repo (`docs/` u otra) y qué idiomas (es/en) cubre en v1.
> - [x] Lista explícita de lo que **no** se mueve en P34 (p. ej. catálogo de tools, backlog).
> - [x] Preguntas abiertas resueltas o aparcadas con dueño (vault en git, sync automático, i18n de docs).
> - [x] La ficha [[Extraer documentación pública fuera del vault]] se puede implementar sin reabrir el “qué”.

## Plan / Tareas

> [!abstract] Pasos
>
> - [x] Listar carpetas top de `ComposioPluginVault/Documentación/` y raíces del repo (`README*`, `comunidad.md`, scripts de release-notes).
> - [x] Etiquetar cada bloque público / interno / privado; anotar dependencias (README → vault, imágenes, release workflow).
> - [x] Proponer árbol `docs/` (o equivalente) y qué queda solo en vault.
> - [x] Anotar decisiones en esta ficha (Implementación) y enlazar P34.
> - [x] Revisar con Jorge antes de migrar archivos.

## Verificación

> [!success] Antes de cerrar
> - [x] Inventario revisado (no hace falta build/tests de código)
> - [x] P34 actualizada con el alcance cerrado por este ítem
> - [x] Docs / changelog: no (solo investigación)
> - [x] Revisión de seguridad: ninguna zona pública propuesta arrastra `Privado/` ni entorno local

## Documentación / Enlaces

> [!note] Enlaces
> - Depende de: ninguna
> - Siguiente: [[Extraer documentación pública fuera del vault]] (P34)
> - Relacionadas: [[Revisión masiva de documentación]], [[Quitar detalles del entorno local de Seguridad]], [[Documentación]]
> - Repo: [README.md](https://github.com/jaminsmoke/obsidian-composio-tools/blob/main/README.md), `ComposioPluginVault/Documentación/comunidad.md`

## Implementación

> [!example]- Cierre 2026-12-08
>
> ### Resumen de lo implementado
> Inventario + frontera acordada para P34. Destino público: `docs/` en la raíz. Idiomas v1: EN canónico en GitHub/community + ES donde ya existe (README.es, textos comunidad).
>
> ### Inventario (ruta → etiqueta → destino P34)
>
> | Ruta | Archivos trackeados (aprox.) | Etiqueta | Destino P34 |
> | --- | ---: | --- | --- |
> | `README.md` / `README.es.md` | 2 | Público | Se quedan en raíz; enlazan a `docs/` |
> | `ComposioPluginVault/Documentación/Panel y uso.md` | 1 | Público | → `docs/` (guía de usuario) |
> | `ComposioPluginVault/Documentación/Seguridad.md` | 1 | Público | → `docs/` (ya sin entorno local) |
> | `ComposioPluginVault/Documentación/comunidad.md` | 1 | Público | → `docs/` (ficha community.obsidian.md) |
> | `ComposioPluginVault/Documentación/release-notes.md` | 1 | Público | → `docs/release-notes.md` (+ actualizar `scripts/release-notes.ts`) |
> | `ComposioPluginVault/Documentación/Desarrollo/images/*.png` | 5 | Público | → `docs/images/` |
> | `ComposioPluginVault/Documentación/Documentación.md` | 1 | Mixto | Índice vault: interno; opcional `docs/README.md` público corto |
> | `ComposioPluginVault/Documentación/Desarrollo.md` | 1 | Interno | Vault only |
> | `…/Desarrollo/Backlog/**` | ~41 | Interno | Vault only; **no** se mueve |
> | `…/Desarrollo/Conexiones/**` | ~1796 | Interno | Vault only; **no** se mueve |
> | `…/Desarrollo/Marcos/**` | ~15 | Interno | Vault only (referencia de diseño; no guía de usuario) |
> | `ComposioPluginVault/Agents.md` | 1 | Interno | Vault only |
> | `ComposioPluginVault/Paneles/**` | 2 | Interno | Vault / sandbox |
> | `ComposioPluginVault/Workspaces/**` | 3 | Interno | Sandbox de ejemplo |
> | `ComposioPluginVault/Privado/**` | 0 (gitignored) | Privado | Sigue fuera de git |
> | `ComposioPluginVault/.obsidian/**` | config | Interno | Vault config |
>
> **Dependencias detectadas**
> - README(es) enlazan `ComposioPluginVault/Documentación/…` y rutas de imagen `Documentación/images/…` que **no existen** (las PNG reales están en `Documentación/Desarrollo/images/`). P34 debe corregir eso al migrar.
> - `scripts/release-notes.ts` lee `ComposioPluginVault/Documentación/release-notes.md`.
>
> ### Árbol público propuesto (`docs/`)
> ```text
> docs/
>   README.md          # índice corto EN (opcional ES mirror o sección)
>   usage.md           # desde Panel y uso
>   security.md        # desde Seguridad
>   community.md       # desde comunidad.md
>   release-notes.md
>   images/
>     panel.png …
> ```
> Nombres EN en rutas públicas; el contenido puede seguir bilingüe o con pareja `.es.md` si hace falta (v1: EN + textos ES de comunidad/README ya existentes).
>
> ### Lo que P34 no mueve
> Backlog, Conexiones/catálogo, Marcos de revisión, Desarrollo.md, Agents, Paneles, Workspaces, `.obsidian`, Privado.
>
> ### Decisiones y desviaciones
> - **Carpeta pública:** `docs/` (no bajo `src/`).
> - **Vault en git:** se mantiene trackeado como sandbox + docs internas. **No** se hace `git rm --cached` masivo en P34.
> - **Untrack del catálogo Conexiones:** aparcado (posible ítem futuro); no bloquea P34.
> - **Sync automático vault→docs:** fuera de alcance.
> - **i18n completa de guías:** fuera de alcance v1.
>
> ### Pendiente / seguimiento
> Ejecutar [[Extraer documentación pública fuera del vault]] (P34). Ítem futuro opcional: dejar de trackear `Desarrollo/Conexiones/`.
>
> ### Fecha de cierre y versión
> 2026-12-08 · sin bump (solo investigación)
