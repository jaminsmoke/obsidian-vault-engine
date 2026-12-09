---
estado: Hecho
prioridad: Media
area: Workflows
tipo: Deuda técnica
esfuerzo: M
orden: 575
creado: 2026-12-09
cerrado: 2026-12-09
depende_de:
  - "[[Inspeccionar nodos y ejecuciones]]"
propuesta: P83
origen: Revisión técnica de la versión 0.6.2
cssclasses:
  - backlog
---

# Separar los formularios del inspector y conservar su edición

## Contexto / Problema

> [!info] Situación actual
> `ui/inspector/inspector.ts` tiene 592 líneas y reúne lectura del grafo, selección, tres formularios, guardado y trazas. El inspector y todas las tarjetas se suscriben a cada cambio del controlador. El `render()` vacía el DOM del inspector aunque cambie otro workflow. Las lecturas asíncronas pueden terminar en un orden distinto al de selección.

## Por qué importa

> [!warning] Impacto
> Una ejecución de fondo puede volver a montar el formulario y descartar texto sin guardar o quitarle el foco. Añadir un tipo de nodo obliga a tocar el mismo archivo que gestiona el ciclo de vida del inspector.

## Propuesta

> [!tip] Qué haremos
> Mantener en la vista la selección y el ciclo de vida. Separar en la carpeta `inspector/` los formularios por tipo y el render de trazas. Limitar las actualizaciones de ejecución a la ruta pertinente y actualizar la traza sin reconstruir el editor. Aplicar solo la lectura de grafo que corresponda a la selección vigente.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Escribir una consulta en Dataview y ejecutar otro workflow conserva texto y foco.
> - [x] Al cambiar de Canvas con dos lecturas pendientes prevalece el último Canvas seleccionado.
> - [x] Los formularios de evento, condición y Dataview y el render de trazas quedan en archivos separados y mantienen sus acciones actuales.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Separar vista, editores y trazas. Reusar las filas comunes de formulario donde ya se repiten.
> - [x] Añadir una prueba de actualización fuera de contexto y verificar el foco en Obsidian.

## Verificación

> [!success] Antes de cerrar
> - [x] Pruebas y comprobaciones del cambio registradas.

## Documentación / Enlaces

> [!note] Enlaces
> - `src/modules/workspaces/workflows/ui/inspector/inspector.ts:64,93,117,249,360,431,554` y `engine/controller.ts:153`.

## Implementación

> [!example]- Implementación en 0.6.9
> Formularios, presentación de ajustes y trazas quedaron separados. En Obsidian, el mismo campo de Dataview mantuvo texto y foco al ejecutar su propio Canvas y otro. Dos lecturas resueltas en orden inverso conservaron la última selección. 668 pruebas, build y lint en verde.
