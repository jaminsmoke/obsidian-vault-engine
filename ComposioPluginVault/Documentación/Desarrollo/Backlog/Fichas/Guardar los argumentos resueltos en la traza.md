---
estado: Por hacer
prioridad: Media
area: Workflows
tipo: Mejora
esfuerzo: S
orden: 630
creado: 2026-12-09
depende_de:
  - "[[Inspeccionar nodos y ejecuciones]]"
propuesta: P94
origen: Pendiente de la ficha P84; desviación anotada en 0.5.8
cssclasses:
  - backlog
---

# Guardar los argumentos resueltos en la traza

## Contexto / Problema

> [!info] Situación actual
> `engine/trace.ts` guarda lo que cada nodo recibió y devolvió, pero en un `tool` no aparecen los `args` finales: las plantillas `{{input.dias}}` y `{{item.id}}` ya se sustituyeron cuando se hizo la llamada, y la traza no las conserva. Al revisar una ejecución no se puede saber con qué argumentos se llamó a Composio.
>
> Además, El motor permite hasta tres workflows encadenados contando el raíz (`maxCallDepth`). Falta acotar cuántos nodos de un subworkflow muestra el inspector y avisar cuando se recorte la traza.

## Por qué importa

> [!warning] Impacto
> Sin los argumentos resueltos, un error de la API se diagnostica a ciegas: hay que reproducir la ejecución para ver qué valor tomó una plantilla. Y el panel pierde legibilidad cuando un flujo llamado tiene muchos nodos.

## Propuesta

> [!tip] Qué haremos
> - Añadir los `args` resueltos a la traza del nodo `tool`, pasados por `preview()` (mismos topes de 20 elementos, profundidad 4 y 4 000 caracteres) y con las claves sensibles en `••••`.
> - Poner un tope de nodos por flujo llamado, con un aviso «se muestran N de M» y sin cortar la ejecución.
> - Tests de los dos cambios.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] La traza de un `tool` muestra los argumentos con los que se llamó, ya resueltos.
> - [ ] Los valores sensibles siguen ocultos y los datos largos se recortan con el mismo criterio.
> - [ ] Un flujo llamado con más nodos que el tope lo dice en el panel y la ejecución termina igual.
> - [ ] Sin cambios en el resultado de la ejecución.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Pasar los `args` resueltos al registrador de la traza en `engine/run.ts`.
> - [ ] Recortarlos con `preview()` y redactar claves sensibles.
> - [ ] Acotar los nodos al construir la traza anidada y mostrar el recorte en `ui/inspector/trace.ts`.
> - [ ] Tests y prueba en Obsidian.

## Verificación

> [!success] Antes de cerrar
> - [ ] Tests pasan
> - [ ] Build OK
> - [ ] Probado en Obsidian
> - [ ] Docs / changelog actualizados
> - [ ] Revisión de seguridad (ninguna clave ni secreto visible)

## Documentación / Enlaces

> [!note] Enlaces
> - `src/modules/workspaces/workflows/engine/trace.ts`, `run.ts` y `calls.ts`.
> - `src/modules/workspaces/workflows/ui/inspector/trace.ts`.
> - [[Inspeccionar nodos y ejecuciones]], [[Llamar a un workflow desde otro Canvas]].

## Implementación

> [!example]- Rellenar al terminar
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
