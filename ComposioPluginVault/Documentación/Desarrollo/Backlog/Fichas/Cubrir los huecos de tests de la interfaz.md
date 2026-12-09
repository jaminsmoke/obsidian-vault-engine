---
estado: Por hacer
prioridad: Baja
area: Desarrollo
tipo: Deuda técnica
esfuerzo: M
orden: 650
creado: 2026-12-09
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
> Hay 668 tests en 85 archivos, con el motor, los nodos, el Canvas y las workspaces bien cubiertos. Los módulos de interfaz acoplados a Obsidian quedaron exentos o con huecos: inspector, tarjetas de work page, formularios y algunos helpers de vista. La política de la ficha P38 pide decidir para cada uno entre test, hueco anotado o exención.

## Por qué importa

> [!warning] Impacto
> Las pantallas son lo que más se toca en cada versión y lo que menos se prueba. Cada cambio de formulario o de tarjeta se valida a mano en Obsidian, y eso no se puede repetir en CI.

## Propuesta

> [!tip] Qué haremos
> Recorrer el inventario de la ficha P38 y, para los módulos de interfaz con lógica pura dentro, extraer esa lógica y añadir el test hermano. Lo que dependa del DOM o de Obsidian se queda con exención anotada y el motivo.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] Cada módulo de `ui/` tiene test, hueco anotado o exención con motivo.
> - [ ] Los módulos con lógica extraíble tienen su test hermano.
> - [ ] El inventario de cobertura del vault está actualizado.
> - [ ] Sin cambios de comportamiento y con la suite en verde.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Listar los módulos de UI y su estado real frente a la política.
> - [ ] Extraer la lógica pura de los prioritarios (formularios, tarjetas, inspector).
> - [ ] Escribir los tests hermanos.
> - [ ] Actualizar el inventario del vault.

## Verificación

> [!success] Antes de cerrar
> - [ ] Tests pasan
> - [ ] Build OK
> - [ ] Lint OK
> - [ ] Inventario actualizado

## Documentación / Enlaces

> [!note] Enlaces
> - [[Política de tests SourceSide y Source Mirror]], [[Cobertura de UI y frames]].
> - `src/modules/workspaces/workflows/ui/`, `src/modules/documents/`.

## Implementación

> [!example]- Rellenar al terminar
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
