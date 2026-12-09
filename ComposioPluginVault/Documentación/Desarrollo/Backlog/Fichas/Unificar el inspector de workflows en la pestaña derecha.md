---
estado: Por hacer
prioridad: Alta
area: Workflows
categoria: UX/UI
tipo: Bug
esfuerzo: L
orden: 705
creado: 2026-12-09
depende_de:
  - "[[Editar los demás nodos desde el inspector]]"
  - "[[Ver la traza del nodo seleccionado en el Canvas]]"
propuesta: P111
origen: Prueba en Obsidian 0.7.12 con el usuario y revisión P110
cssclasses:
  - backlog
---

# Unificar el inspector de workflows en la pestaña derecha

## Contexto / Problema

Al seleccionar «Listar repositorios» en «Repositories List», Obsidian muestra dos formularios para `consulta`. El panel embebido ocupa parte del grafo y ofrece YAML, conexiones y resultados. La pestaña lateral muestra el mismo nodo, sus ajustes y su traza. En el editor integrado, el panel embebido guarda por el historial de la vista. El formulario lateral usa `updateCanvasNode`, que para un `.workflow` escribe directamente en la bóveda y puede volver a montar la vista.

## Propuesta

Usar la pestaña del inspector de workflows en la barra derecha como destino de **Editar nodo**, la configuración avanzada, las conexiones y la consulta de traza y resultados. Cuando el `.workflow` está abierto, las ediciones del inspector pasan por el documento y el historial de la vista activa. Canvas nativo conserva su ruta de guardado y el trabajo con el documento cerrado conserva su ruta existente.

## Criterios de aceptación

- [ ] Tanto **Editar nodo** como la apertura explícita muestran la misma pestaña derecha. El grafo ocupa toda la vista central y mantiene su menú contextual y atajos.
- [ ] La pestaña permite configurar un nodo por formulario o YAML, inspeccionar y cambiar conexiones, y consultar resultados y traza. Conserva los controles de conexión por nombre y desconexión que ya ofrece el editor.
- [ ] Una edición confirmada y una desconexión se pueden deshacer y rehacer desde el workflow abierto. Se conservan las posiciones, las aristas ajenas y el estado válido si la edición falla.
- [ ] Cambiar de archivo o selección mantiene los cambios sin aplicar vinculados a su nodo, o pide resolverlos antes de descartarlos. El guardado queda bloqueado mientras corre el workflow.
- [ ] Se conserva la selección en ambos sentidos y la política de apertura automática. Cerrar la pestaña se respeta hasta abrir otro workflow o pedir explícitamente el inspector. Probar también un `.canvas` de workflow y el guardado con el archivo cerrado.

## Verificación

Repetir la reproducción de 0.7.12 en «Repositories List». Abrir también «Cobertura de herramientas». Usar copias para probar cambios, Deshacer, ejecución y reapertura con dos workflows activos.

## Enlaces

- `editor/surface.ts`, `editor/inspector.ts`, `editor/view.ts`, `ui/inspector/inspector.ts` y `canvas/edit.ts` bajo `src/modules/workspaces/workflows/`.
- [[Abrir el inspector al abrir un workflow]], [[Ver la traza del nodo seleccionado en el Canvas]] y [[Desconectar nodos sin borrar el resto del workflow]].
