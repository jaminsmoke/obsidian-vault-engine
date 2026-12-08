---
estado: Por hacer
prioridad: Media
area: Documentación
tipo: Investigación
esfuerzo: S
orden: 310
creado: 2026-12-08
depende_de: []
propuesta: P33
origen: Mezcla vault interno / docs públicas en GitHub tras 0.5.30
cssclasses:
  - backlog
---

# Inventario y frontera de docs públicas vs internas

## Contexto / Problema

> [!info] Situación actual
> El vault `ComposioPluginVault/` concentra uso, desarrollo, backlog, catálogo de tools, seguridad, `release-notes` y capturas. Git trackea ~1860 archivos bajo `Documentación/`. Lo público de producto son sobre todo `README.md` / `README.es.md`, pero el README **enlaza al vault** y las capturas viven en `ComposioPluginVault/Documentación/images/`. `Privado/` ya está en `.gitignore`; el resto interno (backlog, Agents, Desarrollo, fichas de Conexiones) se publica en el repo como si fuera documentación de usuario.

## Por qué importa

> [!warning] Impacto
> Quien abre el repo en GitHub ve backlog, hallazgos de API y notas de desarrollo mezclados con guías de uso. La ficha de community.obsidian.md y el README no tienen un canónico claro fuera del vault. Antes de mover carpetas hace falta acordar qué es público, qué es interno y qué debe dejar de trackearse.

## Propuesta

> [!tip] Qué haremos
> Inventario por zona del vault (y README / comunidad / release-notes) con etiqueta **público** / **interno** / **privado**. Decidir el destino canónico de lo público (propuesta de partida: carpeta `docs/` en la raíz del repo, no bajo `src/`). Dejar por escrito la frontera y las preguntas abiertas que alimentan [[Extraer documentación pública fuera del vault]].
>
> **Clasificación orientativa (a validar en el inventario)**
> - **Público:** README(es), textos community.obsidian.md, guía corta de usuario, seguridad de usuario (sin entorno local), changelog/release-notes, capturas del plugin.
> - **Interno:** backlog/fichas, Desarrollo, Agents, catálogo Conexiones/GitHub, marcos de revisión, Workspaces de ejemplo como sandbox.
> - **Privado (ya gitignored o a confirmar):** `Privado/`, secretos, entornos locales.
>
> **Pregunta abierta:** ¿el vault sigue en git solo como sandbox del plugin, o se deja de trackear casi toda `Documentación/` interna?

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] Hay una tabla o nota de inventario: ruta → público / interno / privado, con destino propuesto.
> - [ ] Queda decidido el nombre/ruta de la carpeta pública en el repo (`docs/` u otra) y qué idiomas (es/en) cubre en v1.
> - [ ] Lista explícita de lo que **no** se mueve en P34 (p. ej. catálogo de tools, backlog).
> - [ ] Preguntas abiertas resueltas o aparcadas con dueño (vault en git, sync automático, i18n de docs).
> - [ ] La ficha [[Extraer documentación pública fuera del vault]] se puede implementar sin reabrir el “qué”.

## Plan / Tareas

> [!abstract] Pasos
>
> - [ ] Listar carpetas top de `ComposioPluginVault/Documentación/` y raíces del repo (`README*`, `comunidad.md`, scripts de release-notes).
> - [ ] Etiquetar cada bloque público / interno / privado; anotar dependencias (README → vault, imágenes, release workflow).
> - [ ] Proponer árbol `docs/` (o equivalente) y qué queda solo en vault.
> - [ ] Anotar decisiones en esta ficha (Implementación) y enlazar P34.
> - [ ] Revisar con Jorge antes de migrar archivos.

## Verificación

> [!success] Antes de cerrar
> - [ ] Inventario revisado (no hace falta build/tests de código)
> - [ ] P34 actualizada con el alcance cerrado por este ítem
> - [ ] Docs / changelog: no (solo investigación)
> - [ ] Revisión de seguridad: marcar si alguna nota pública arrastra datos sensibles

## Documentación / Enlaces

> [!note] Enlaces
> - Depende de: ninguna
> - Siguiente: [[Extraer documentación pública fuera del vault]] (P34)
> - Relacionadas: [[Revisión masiva de documentación]], [[Quitar detalles del entorno local de Seguridad]], [[Documentación]]
> - Repo: [README.md](https://github.com/jaminsmoke/obsidian-composio-tools/blob/main/README.md), `ComposioPluginVault/Documentación/comunidad.md`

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
