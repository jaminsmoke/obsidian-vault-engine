---
estado: Hecho
prioridad: Media
area: Documentación
tipo: Investigación
esfuerzo: S
orden: 325
creado: 2026-12-08
cerrado: 2026-12-08
depende_de: []
propuesta: P37
origen: ¿Hace falta ficha+verificación por tool o bastan conexiones nuevas vía API?
cssclasses:
  - backlog
---

# Política del catálogo de tools en el vault

> [!success] Hecho 2026-12-08
> Política cerrada: runtime sin ficha; fichas opcionales para Dev; UI agrupa por Lectura/Escritura de la API.

## Contexto / Problema

> [!info] Situación actual
> Bajo `Documentación/Desarrollo/Conexiones/` hay ~1796 fichas por tool (estado, verificado, ejemplos de bloques). El plugin las indexa (`src/core/composio/catalog.ts`) para enriquecer snippets y badges. **Ejecutar e insertar ya funcionan sin ficha**: `blockOptions` / `synthesizeBlock` caen al schema de la API (`src/core/composio/tools/snippet.ts`).

## Por qué importa

> [!warning] Impacto
> Verificar tool a tool no escala. El catálogo vault no debe ser requisito de producto ni deuda que bloquee releases.

## Propuesta

> [!tip] Qué haremos
> Decidir por escrito la política (cerrada abajo en Implementación).

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Hay una decisión explícita (esta ficha / nota) sobre runtime sin ficha vs catálogo opcional.
> - [x] Queda claro qué se sigue manteniendo a mano (si algo).
> - [x] Cambio de código mínimo (UI Lectura/Escritura por API + badge documentada).
> - [x] [[Vista lateral solo Conexiones]] puede implementarse sin reabrir el “qué” del catálogo.

## Plan / Tareas

> [!abstract] Pasos
>
> - [x] Confirmar con Jorge: fichas siguen en Dev cuando aporten; no hay que conectar todas las apps.
> - [x] Escribir la política en Implementación + enlace desde [[Conexiones]].
> - [x] Relajar agrupado UI: Lectura/Escritura por API; ficha = badge «Documentada».
> - [x] Seguimientos anotados: untrack catálogo (opcional, P33); P36 sin reabrir política.
> - [x] No migrar ni borrar fichas en este ítem.

## Verificación

> [!success] Antes de cerrar
> - [x] Decisión revisada
> - [x] Docs internas + `docs/usage.md`
> - [x] Seguridad: no implica secretos

## Documentación / Enlaces

> [!note] Enlaces
> - Relacionadas: [[Inventario y frontera de docs públicas vs internas]], [[Vista lateral solo Conexiones]], [[Conexiones]]
> - Código: `src/core/composio/catalog.ts`, `src/core/composio/tools/snippet.ts`, `src/ui/view/tools.ts`

## Implementación

> [!example]- Cierre 2026-12-08
>
> ### Política (canónica)
>
> 1. **Runtime:** cualquier toolkit conectado en Composio se lista, inserta marcos (sintéticos) y ejecuta **sin** ficha en el vault.
> 2. **Fichas vault:** opcionales — ejemplos curados, rarezas de API, demos y descubrimiento en Dev. **No** son requisito para «soportar» una app ni para el usuario final.
> 3. **Dev:** no hay que conectar todas las cuentas/herramientas. Se documentan las que aporten; el resto vive solo vía API.
> 4. **UI:** agrupa por **Lectura / Escritura** según la tool (API). La ficha, si existe y está completada, aporta badge «Documentada» y mejores snippets — no un cubo «Sin verificar» que parezca roto.
> 5. **Git / untrack** del catálogo masivo: aparcado (sugerido en P33); no bloquea esta decisión ni releases.
>
> ### Resumen de lo implementado
> Ficha cerrada + copy/agrupado UI + nota en Conexiones + `docs/usage.md`.
>
> ### Archivos / commits / PR
> `src/ui/view/tools.ts`, `src/ui/view/detail.ts`, `src/core/i18n/{es,en}.ts`, `docs/usage.md`, `Conexiones.md`, esta ficha.
>
> ### Decisiones y desviaciones
> - No se borran ni dejan de trackear las ~1796 fichas en este ítem.
> - `isSupported` / `isVerified` se conservan para badges/snippets; dejan de mandar el agrupado de la lista.
>
> ### Pendiente / seguimiento
> - P36: vista solo Conexiones (sin reabrir esta política).
> - Opcional: untrack catálogo en git (P33).
>
> ### Fecha de cierre y versión
> 2026-12-08 · 0.5.35
