---
estado: Hecho
prioridad: Baja
area: Desarrollo
tipo: Deuda técnica
esfuerzo: M
orden: 650
creado: 2026-12-09
cerrado: 2026-12-09
depende_de:
  - "[[Política de tests SourceSide y Source Mirror]]"
propuesta: P98
origen: Pendiente de P38
cssclasses:
  - backlog
---

# Cubrir los huecos de tests de la interfaz

## Contexto / Problema

> [!info] Situación actual
> Hay pruebas del motor, del documento del editor y de la traza. Quedan por inventariar los huecos de los módulos de interfaz acoplados a Obsidian, como el inspector, los formularios, las tarjetas de work page y los controles del editor integrado. La política de la ficha P38 pide decidir para cada uno entre test, hueco anotado o exención.

## Por qué importa

> [!warning] Impacto
> Las pantallas son lo que más se toca en cada versión y lo que menos se prueba. Cada cambio de formulario o de tarjeta se valida a mano en Obsidian, y eso no se puede repetir en CI.

## Propuesta

> [!tip] Qué haremos
> Recorrer el inventario de la ficha P38 y, para los módulos de interfaz con lógica pura dentro, extraer esa lógica y añadir el test hermano. Lo que dependa del DOM o de Obsidian se queda con exención anotada y el motivo.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Cada módulo de interfaz revisado en `ui/` y `editor/` tiene un test, un hueco anotado o una exención con motivo.
> - [x] Los módulos con lógica extraíble tienen su test hermano.
> - [x] El inventario de cobertura del vault está actualizado.
> - [x] Sin cambios de comportamiento y con la suite en verde.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Listar los módulos de UI y su estado real frente a la política.
> - [x] Extraer la lógica pura de los prioritarios (formularios, tarjetas, inspector).
> - [x] Escribir los tests hermanos.
> - [x] Actualizar el inventario del vault.

## Verificación

> [!success] Antes de cerrar
> - [x] Tests pasan
> - [x] Build OK
> - [x] Lint OK
> - [x] Inventario actualizado

> [!success] Comprobación
> `nodes/summary.ts` y `nodes/state.ts` salieron de la tarjeta DOM y tienen test propio; `editor/history.ts` y `editor/scene.ts` también. El inventario documenta los tests hermanos y las exenciones DOM/WASM del editor. 700 pruebas, lint y build en verde.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Política de tests SourceSide y Source Mirror]], [[Cobertura de UI y frames]].
> - `src/modules/workspaces/workflows/ui/`, `src/modules/workspaces/workflows/editor/` y `src/modules/documents/`.

## Implementación

> [!example]- Implementación en 0.7.10
> Se extrajo el resumen de configuración (`nodes/summary.ts`) y el texto de estado (`nodes/state.ts`) de la capa DOM, con tests hermanos. Se añadieron tests para `editor/history.ts` y `editor/scene.ts`. El inventario de cobertura marca los tests nuevos y deja anotadas las exenciones de `editor/` por DOM, WASM u Obsidian, junto con la parte pura de `ui/card/appearance.ts`.
