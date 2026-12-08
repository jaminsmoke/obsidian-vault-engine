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
> Crear la carpeta pública acordada en P33; mover o copiar ahí los canónicos públicos (guía de usuario, seguridad de usuario, comunidad, changelog si aplica, imágenes). Actualizar README(es), script/flujo de release-notes si hace falta, y el índice del vault para que lo público apunte al repo. Ajustar `.gitignore` / tracking según la decisión de P33 sobre docs internas.
>
> **Fuera de alcance (salvo que P33 lo meta)**
> - Sacar el vault entero de git.
> - Sync automático vault → `docs/`.
> - Reescribir el catálogo de Conexiones/GitHub.
> - i18n completa de todas las guías (solo lo que P33 marque para v1).
>
> **Pregunta abierta (la cierra P33):** ¿el vault deja de trackear `Documentación/Desarrollo/` y backlog, o solo deja de ser la fuente pública?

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
> - [ ] Esperar el inventario y decisiones de [[Inventario y frontera de docs públicas vs internas]].
> - [ ] Crear árbol público y migrar archivos/canónicos.
> - [ ] Actualizar README(es), índice del vault y rutas de imágenes.
> - [ ] Ajustar release-notes / scripts si la ruta canónica cambia.
> - [ ] Aplicar `.gitignore` o `git rm --cached` según P33 (sin borrar el vault local).
> - [ ] Comprobar enlaces en GitHub y que el plugin en la bóveda de desarrollo sigue usable.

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
