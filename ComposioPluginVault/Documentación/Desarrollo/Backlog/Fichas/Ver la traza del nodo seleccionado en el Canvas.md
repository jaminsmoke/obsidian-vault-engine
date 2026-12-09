---
estado: Por hacer
prioridad: Baja
area: Workflows
categoria: UX/UI
tipo: Mejora
esfuerzo: M
orden: 635
creado: 2026-12-09
depende_de:
  - "[[Inspeccionar nodos y ejecuciones]]"
propuesta: P95
origen: Pendiente de la ficha P84
cssclasses:
  - backlog
---

# Ver la traza del nodo seleccionado en el Canvas

## Contexto / Problema

> [!info] Situación actual
> [[Abrir el inspector al abrir un workflow|P101]] incorporó la selección en ambos sentidos para Canvas. [[Evaluar un motor de grafo para los workflows|P103]] conectó la vista WASM al mismo inspector y la ejecución resalta el camino recorrido. Queda validar que la traza y el resaltado siguen al nodo en ambos formatos y al reabrir el archivo.

## Por qué importa

> [!warning] Impacto
> En un workflow grande, seleccionar un nodo desde el grafo o desde la traza tiene que llevar al mismo punto. Al cerrar el lienzo, el inspector debe poder seguir mostrando el último resultado.

## Propuesta

> [!tip] Qué haremos
> Verificar en Obsidian la selección en los dos sentidos, el resaltado del nodo y la recuperación de la traza al reabrir. Diferenciar cualquier fallo del editor integrado de los casos de compatibilidad con Canvas.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] La sincronización de la selección entre el workflow y el inspector está implementada.
> - [ ] La traza y el resaltado corresponden al mismo nodo al seleccionar desde ambas vistas.
> - [ ] El inspector conserva el resultado al cerrar el lienzo y recupera la selección tras reabrirlo.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Ejecutar «Cobertura de herramientas» desde el editor `.workflow` y comprobar ambos sentidos de la selección.
> - [ ] Repetir la verificación con una copia como `.canvas` y comprobar la traza después de cerrar y reabrir cada formato.
> - [ ] Registrar el resultado y corregir los casos que fallen.

## Verificación

> [!success] Antes de cerrar
> - [ ] Tests pasan
> - [ ] Build OK
> - [ ] Probado en Obsidian con captura
> - [ ] Docs / changelog actualizados
> - [ ] Revisión de seguridad (uso de API interna)

## Documentación / Enlaces

> [!note] Enlaces
> - `src/modules/workspaces/workflows/editor/surface.ts`, `canvas/selection.ts` y `ui/inspector/inspector.ts`.
> - [[Inspeccionar nodos y ejecuciones]], [[Abrir el inspector al abrir un workflow]] y [[Evaluar un motor de grafo para los workflows]].

## Implementación

> [!example]- Rellenar al terminar
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
