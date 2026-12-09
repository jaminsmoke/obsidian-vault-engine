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
> La traza de un nodo solo se ve abriendo el inspector y eligiendo el nodo en su lista. No hay forma de ir de la tarjeta que interesa a su traza, ni de saber qué tarjeta corresponde al nodo que se está mirando en el panel. Para saber qué tarjeta está seleccionada hace falta una API pública y Canvas no la expone; `canvas/native.ts` ya accede a la vista para otras operaciones.

## Por qué importa

> [!warning] Impacto
> Con un Canvas de cinco o seis nodos la lista del inspector basta, pero en cuanto el grafo crece se buscan los nodos por su identificador, que es el dato menos visible de la tarjeta.

## Propuesta

> [!tip] Qué haremos
> - Si la vista del Canvas permite leer la selección, abrir el inspector en ese nodo al seleccionarlo.
> - Resaltar la tarjeta del nodo que se inspecciona.
> - Si no hay API utilizable, ofrecer el enlace inverso: «ver en el Canvas» desde el inspector, que abre el archivo y centra la tarjeta.
> - Todo el acceso a la vista interna, protegido y con respaldo si la API cambia.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] Seleccionar una tarjeta en el Canvas con el inspector abierto muestra la traza de su nodo, o el botón que la abre.
> - [ ] El nodo inspeccionado se distingue en el Canvas.
> - [ ] Sin Canvas abierto o sin API disponible, el inspector sigue funcionando igual y sin errores.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Comprobar qué expone la vista del Canvas sobre la selección y anotarlo.
> - [ ] Conectar la selección con el inspector y el resaltado.
> - [ ] Añadir el enlace «ver en el Canvas» como respaldo.
> - [ ] Probar con el Canvas de «Cobertura de herramientas».

## Verificación

> [!success] Antes de cerrar
> - [ ] Tests pasan
> - [ ] Build OK
> - [ ] Probado en Obsidian con captura
> - [ ] Docs / changelog actualizados
> - [ ] Revisión de seguridad (uso de API interna)

## Documentación / Enlaces

> [!note] Enlaces
> - `src/modules/workspaces/workflows/canvas/native.ts`, `canvas/edit.ts`.
> - `src/modules/workspaces/workflows/ui/inspector/inspector.ts`.
> - [[Inspeccionar nodos y ejecuciones]], [[Editar los demás nodos desde el inspector]].
> - Esta ficha cubre también el cambio automático del inspector al seleccionar otro nodo, junto con [[Abrir el inspector al abrir un workflow]] (P101).

## Implementación

> [!example]- Rellenar al terminar
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
