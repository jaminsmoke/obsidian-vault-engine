---
estado: Hecho
prioridad: Alta
area: Documentación
tipo: Mejora
esfuerzo: L
orden: 300
creado: 2026-12-08
cerrado: 2026-12-08
depende_de:
  - "[[Workspace - ejemplo GitHub Repositories List]]"
propuesta: P27
origen: Docs obsoletas tras Workspaces 0.5.19–0.5.26
cssclasses:
  - backlog
---

# Revisión masiva de documentación

> [!success] Hecho 2026-12-08
> Guías, README(es), índice e Inicio alineados con `Workspaces/GitHub/Repositories List/`. Fichas Hecho sin «ejemplo actual» falso. `release-notes` históricas sin tocar.

## Contexto / Problema

> [!info] Situación al arrancar
> - Enlaces a carpetas retiradas (`Workspaces/Ejemplo/`, demos bajo `Workflows/GitHub/…`).
> - Fichas **Hecho** con “ejemplo actual” que ya no existía.
> - Índices y README sin Workspaces / ejemplo canónico.

## Por qué importa

> [!warning] Impacto
> Documentación contradicha confunde al usuario (y a nosotros) y hace que cada feature nueva arrastre deuda de texto.

## Propuesta

> [!tip] Qué hicimos
> - Inventario y grep de rutas obsoletas.
> - Una verdad: ejemplo canónico `Workspaces/GitHub/Repositories List/`.
> - Panel legado `Paneles/Repositorios sin actividad.md` **se conserva como pointer** a `type: view` (no se elimina).
> - Fichas Hecho: notas de «estado en vault» + enlaces reales; historia de diseño etiquetada como histórica.
> - README / `Inicio` / `Documentación` / `Panel y uso` / `Workflows en Canvas` (ya estaba al día).
> - Sin reescribir catálogo de tools ni release-notes históricas.
> - Help strings del plugin: fuera de alcance (i18n / higiene ya cubiertos).

## Decisiones

> [!note] Abiertas → cerradas
> - **Panel legado:** pointer (no archivo, no borrado). El flujo con umbral vive en `src/modules/workspaces/workflows/fixtures/workflows/`.
> - **Help strings en código:** no en este ítem.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Inventario hecho (lista de archivos tocados / descartados)
> - [x] Sin referencias activas a `Workspaces/Ejemplo/` ni a `Workflows/GitHub/` como si existieran en el vault
> - [x] `Inicio.md` + `Workflows en Canvas` + README(es) alineados con 0.5.26+
> - [x] Paneles y docs de desarrollo sin mentir sobre el ejemplo canónico
> - [x] Enlaces wiki principales apuntan a rutas reales del vault
> - [x] Sin JS/TS inventado en el vault

## Plan / Tareas

> [!abstract] Pasos
>
> - [x] Grep de rutas obsoletas
> - [x] Actualizar guías de usuario / desarrollo
> - [x] Limpiar paneles y `Inicio`
> - [x] Pasada a fichas Hecho (solo enlaces “actuales”)
> - [x] README en / es
> - [x] Checklist final

## Verificación

> [!success] Antes de cerrar
> - [x] Grep de rutas muertas limpio (salvo historia explícita en release-notes y migraciones en fichas)
> - [x] Enlaces clave OK (rutas existentes bajo `Workspaces/GitHub/Repositories List/`)
> - [ ] Docs / changelog si el pase merita nota de release (no: solo docs)

## Documentación / Enlaces

> [!note] Enlaces
> [[Workspace - ejemplo GitHub Repositories List]] · [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]] · [[Higiene de src tras monolitos e i18n]]

## Implementación

> [!example]- Cierre 2026-12-08
>
> ### Resumen
> Alineación post-Workspaces: canónico Repositories List; panel legado como pointer; fichas Hecho sin falsos «ejemplo actual».
>
> ### Archivos tocados
> - `README.md`, `README.es.md`
> - `Inicio.md`, `Documentación/Documentación.md`, `Documentación/Panel y uso.md`
> - Fichas: Workspace (paquete / activación / contenido), Parametrizar, Llamar, Work page, Extensión `.workflow`, Inspeccionar, Base cargando
> - Esta ficha
>
> ### Descartado / sin tocar
> - `release-notes.md` históricas (mencionan rutas viejas a propósito)
> - Catálogo de Conexiones
> - Fixtures de test (siguen usando ids `github.repositorios-sin-actividad`)
>
> ### Fecha de cierre
> 2026-12-08
