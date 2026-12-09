---
estado: En curso
prioridad: Alta
area: Bloques
categoria: UX/UI
tipo: Bug
esfuerzo: M
orden: 600
creado: 2026-12-09
depende_de: []
propuesta: P88
origen: Revisión visual en Obsidian 0.6.11
cssclasses:
  - backlog
---

# Asociar las etiquetas accesibles de los formularios y la búsqueda

## Contexto / Problema

> [!info] Situación actual
> En Obsidian, `query`, `limit` y `origin` del inspector tenían `labels.length = 0` y carecían de `aria-label`. El formulario de una nota mostraba «Consulta» y «Ordenar por» como etiquetas sueltas con el mismo problema. El campo «Consulta» era obligatorio según YAML, pero el control no lo exponía. La búsqueda de Conexiones depende del placeholder para identificarse.

## Por qué importa

> [!warning] Impacto
> Al recorrer la interfaz con teclado o lector de pantalla se pierde contexto sobre el campo activo y los datos requeridos. Las etiquetas visibles tampoco sirven como objetivo para enfocar los controles de la nota.

## Propuesta

> [!tip] Qué haremos
> Asociar las etiquetas con los controles, dar un nombre estable a la búsqueda de apps e indicar los campos obligatorios y sus errores. Mantener la validación del plugin y usar los mecanismos nativos de formulario donde encajen.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] Cada campo del caso reproducido tiene un nombre accesible y la etiqueta visible enfoca su control cuando corresponde.
> - [ ] Un campo requerido indica su estado y su mensaje de validación queda asociado al control afectado.
> - [ ] La búsqueda de Conexiones conserva un nombre accesible al escribir y se comprueba la navegación por teclado de los tres componentes.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Corregir los productores de formularios del inspector y los marcos, y el buscador del panel.
> - [ ] Verificar los nombres desde el DOM y el árbol de accesibilidad de Obsidian.

## Verificación

> [!success] Antes de cerrar
> - [ ] Repetir el caso en Obsidian y conservar una captura o medida comparable.

## Documentación / Enlaces

> [!note] Enlaces
> - `src/modules/workspaces/workflows/ui/inspector/forms/form.ts`, `src/modules/documents/frames/form/form.ts` y `src/ui/view/connections.ts`.

## Implementación

> [!example]- Implementación
> Los controles tienen nombres accesibles. Los marcos anuncian qué campos son obligatorios y enfocan el campo que necesita corregirse. El inspector anuncia qué nodo está seleccionado.
