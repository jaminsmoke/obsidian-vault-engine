---
estado: Hecho
prioridad: Media
area: Desarrollo
tipo: Deuda técnica
esfuerzo: L
orden: 385
creado: 2026-12-08
cerrado: 2026-12-08
depende_de: []
propuesta: P45
origen: src/workflows mezcla paquetes del vault (workspace/familia/work page) con el runtime del motor
cssclasses:
  - backlog
---

# Reorganizar src en torno a Workspaces

## Contexto / Problema

> [!info] Situación actual
> `src/workflows/` contenía 64 archivos (41 de código y 23 tests) con dos responsabilidades distintas:
>
> - **Paquete del vault:** `workspace/` (manifiesto, creación, familias, explorador, comandos) y `workpage/` (formato y vista).
> - **Runtime del workflow:** `canvas/`, `engine/`, `nodes/`, `storage/`, `ui/` y `shared/`.
>
> En la bóveda, el modelo real es el contrario: `Workspaces/` es la raíz, una **familia** agrupa **workspaces**, y cada workspace contiene su `.workflow`, su `.workpage` y, si hace falta, su `.base`. Hoy el código esconde esa jerarquía: las familias viven dentro de `workspace/format.ts` y los workflows parecen el contenedor de todo.
>
> Solo `main.ts` importa `workflows/` desde fuera; el resto son imports internos. Eso hace viable mover el bloque completo sin tocar `frames/`, `ui/` ni `payload/`.

## Por qué importa

> [!warning] Impacto
> - El nombre `workflows/` miente: un lector nuevo espera el motor y encuentra también paquetes del vault.
> - Las familias no tienen archivo propio; están mezcladas con el manifiesto y las rutas de workspace.
> - `workspace/` y `workpage/` cuelgan del runtime aunque son artefactos del paquete, no del motor.
> - La documentación de arquitectura y la cobertura de tests repiten la estructura actual; cambiarla una vez deja todo alineado.

## Propuesta

> [!tip] Qué haremos
> Mover el dominio a `src/modules/workspaces/`, con la jerarquía del vault:
>
> ```text
> src/modules/workspaces/
>   families/          # detección, etiquetas y clasificación de family
>     format.ts
>   packages/          # workspace.json y ciclo del paquete
>     format.ts create.ts gates.ts registry.ts explorer.ts commands.ts
>   workflows/         # runtime y artefacto .workflow
>     canvas/ engine/ nodes/ storage/ ui/ shared/ fixtures/
>   workpages/         # formato y vista de .workpage
>     format.ts view.ts
> ```
>
> - **`families/format.ts`** sale de `workspace/format.ts`: `isFamilyFolder`, `classifyWorkspaceFolder`, `workspaceTreeLabel` y el rol del árbol.
> - **`packages/`** conserva el manifiesto, la creación, los gates, el escaneo de manifiestos, el explorador y los comandos. `package.ts` puede renombrarse a `registry.ts` para no confundirlo con "paquete".
> - **`workflows/`** es el bloque actual sin `workspace/` ni `workpage/`.
> - **`workpages/`** sale de `workflows/workpage`.
>
> Alternativa B, si se prefiere menos profundidad: dejar `src/workflows/` como runtime y crear `src/modules/workspaces/` solo para familias y paquetes, con `src/workpages/` aparte. Se documenta aquí antes de ejecutar.

## Inventario de movimientos

> [!abstract] Archivos
>
> | Origen | Destino |
> | --- | --- |
> | `src/workflows/canvas/**` | `src/modules/workspaces/workflows/canvas/**` |
> | `src/workflows/engine/**` | `src/modules/workspaces/workflows/engine/**` |
> | `src/workflows/nodes/**` | `src/modules/workspaces/workflows/nodes/**` |
> | `src/workflows/storage/**` | `src/modules/workspaces/workflows/storage/**` |
> | `src/workflows/ui/**` | `src/modules/workspaces/workflows/ui/**` |
> | `src/workflows/shared/**` | `src/modules/workspaces/workflows/shared/**` |
> | `src/workflows/fixtures/**` | `src/modules/workspaces/fixtures/**` |
> | `src/workflows/workpage/**` | `src/modules/workspaces/workpages/**` |
> | `src/workflows/workspace/**` | `src/modules/workspaces/packages/**` |
> | `workspace/format.ts` (parte familia) | `src/modules/workspaces/families/format.ts` |
>
> Tests y fixtures se mueven con su módulo (SourceSide).

## Impacto técnico

> [!warning] Qué se toca
> - **Imports internos:** los módulos bajo `workspaces/workflows/` ganan un `../` para llegar a `lib/`, `i18n/` y `payload/`.
> - **Fronteras del paquete:** `packages/` importa `../workflows/document/format` y `../workpages/format`; `workflows/canvas/locator` importa `../../packages/format` y `../../packages/registry`.
> - **`main.ts`:** 8 imports de `./workflows/...` pasan a `./workspaces/...`.
> - **Tests:** las rutas de fixtures y los imports cambian con el módulo; no se reescriben casos.
> - **Documentación:** `Arquitectura.md`, `Desarrollo.md`, `Tests/Cobertura actual.md` y las fichas que citan `src/modules/workspaces/workflows/...`.
> - **Git:** mover con `git mv` para conservar historial; el diff debe verse como renombrados.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Existe `src/modules/workspaces/` con `families/`, `packages/`, `workflows/` y `workpages/`.
> - [x] `src/workflows/` ya no existe como carpeta raíz.
> - [x] `families/format.ts` contiene la lógica de familia separada del manifiesto.
> - [x] Los 70 tests siguen viviendo junto a su módulo (SourceSide).
> - [x] Los fixtures viven bajo `src/modules/workspaces/fixtures/`.
> - [x] `main.ts` importa desde `src/modules/workspaces/`.
> - [x] `bun test`, `bun run build` y `bun run lint` pasan.
> - [x] Arquitectura, Desarrollo y Cobertura reflejan la nueva estructura.
> - [x] Sin cambios de comportamiento del plugin.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Confirmar variante A (anidada).
> - [x] Crear `src/modules/workspaces/` y mover por bloques; Git detecta los renombrados.
> - [x] Extraer `families/format.ts` y ajustar `packages/format.ts`.
> - [x] Recalcular imports internos, `main.ts`, `ui/` y `styles.css`.
> - [x] Mover tests y fixtures con su módulo.
> - [x] Renombrar `package.ts` a `registry.ts` si se aprueba. → Se conserva `package.ts`.
> - [x] Actualizar `Arquitectura.md`, `Desarrollo.md` y `Cobertura actual.md`.
> - [x] Verificar tests, build y lint.

## Verificación

> [!success] Antes de cerrar
> - [x] `bun test` con los 575 casos actuales.
> - [x] Build y lint en verde.
> - [x] `git status` sin archivos huérfanos.
> - [x] Sin imports rotos ni rutas de fixture antiguas.
> - [x] Release 0.5.39 publicada.

## Decisiones abiertas

> [!question] Resueltas
> - **Variante A elegida:** todo el dominio bajo `src/modules/workspaces/`, con `workflows/` dentro.
> - **Variante B descartada:** menos profundidad, pero no refleja la bóveda.
> - **Sin renombres:** se conservan `packages/package.ts` y `workflows/`.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Arquitectura/Arquitectura|Arquitectura]].
> - [[Documentación/Desarrollo/Arquitectura/Tests/Tests|Política de tests]].
> - [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]] — modelo de Workspaces, familias y work pages.
> - [[Documentación/Desarrollo/Backlog/Fichas/Cobertura de render y formularios|P44]] — último cambio de estructura de tests.

## Implementación

> [!example]- Implementación 2026-12-08 (cierre 0.5.39)
>
> ### Resumen
> `src/workflows/` desaparece y el dominio pasa a `src/modules/workspaces/`. Las familias ganan módulo propio y los paquetes, work pages y runtime quedan separados. Sin cambios de comportamiento.
>
> ### Estructura final
>
> ```text
> src/modules/workspaces/
>   paths.ts                 # raíz, padre y profundidad bajo Workspaces/
>   families/format.ts       # detección, etiquetas y clasificación
>   packages/                # workspace.json, creación, gates, escaneo, explorador y comandos
>   workflows/               # canvas/ engine/ nodes/ shared/ storage/ ui/
>   workpages/               # formato y vista
>   fixtures/                # workflows/, workpages/, workspaces/
> ```
>
> ### Movimientos
> - `workflows/{canvas,engine,nodes,shared,storage,ui}` → `workspaces/workflows/`.
> - `workflows/workpage` → `workspaces/workpages`.
> - `workflows/workspace` → `workspaces/packages`.
> - `workflows/fixtures` → `workspaces/fixtures` (ancestro común de workflows y work pages).
> - La lógica de familia sale de `packages/format.ts` a `families/format.ts`.
>
> ### Imports y build
> - 47 archivos con imports reescritos; `main.ts`, `ui/settings/tab.ts`, `ui/insert-frame-picker.ts` y `styles.css` ajustados.
> - Rutas de fixtures de los tests de Canvas y motor corregidas a `../../fixtures`.
> - `bun test`, `bun run build` y `bun run lint` en verde.
>
> ### Resultado
> - 70 archivos de test, 575 casos, 2 017 expectativas.
> - 128 módulos; 70 con test hermano, 4 indirectos y 54 con decisión anotada.
> - `main.js` 450.3 kb (sin cambios funcionales).
