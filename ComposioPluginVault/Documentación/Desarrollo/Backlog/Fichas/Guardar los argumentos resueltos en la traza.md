---
estado: Hecho
prioridad: Media
area: Workflows
tipo: Mejora
esfuerzo: S
orden: 630
creado: 2026-12-09
cerrado: 2026-12-09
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
> - [x] La traza de un `tool` muestra los argumentos con los que se llamó, ya resueltos.
> - [x] Los valores sensibles siguen ocultos y los datos largos se recortan con el mismo criterio.
> - [x] Un flujo llamado con más nodos que el tope lo dice en el panel y la ejecución termina igual.
> - [x] Sin cambios en el resultado de la ejecución.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Pasar los `args` resueltos al registrador de la traza en `engine/run.ts`.
> - [x] Recortarlos con `preview()` y redactar claves sensibles.
> - [x] Acotar los nodos al construir la traza anidada y mostrar el recorte en `ui/inspector/trace.ts`.
> - [x] Tests y prueba en Obsidian.

## Verificación

> [!success] Antes de cerrar
> - [x] Tests pasan
> - [x] Build OK
> - [x] Probado en Obsidian
> - [x] Docs / changelog actualizados
> - [x] Revisión de seguridad (ninguna clave ni secreto visible)

> [!success] Comprobación en Obsidian
> La traza de `Listar repositorios` mostró `Argumentos` con `page: 1` y `per_page: 100`. Una llamada de prueba con `token` y un `body` largo mostró `token: ••••` y el texto recortado con el aviso `Recortado`. Un flujo llamado con 41 nodos mostró 40 filas y `Se muestran 40 de 41 nodos.`; la ejecución terminó completada. 687 pruebas, build y lint en verde.

## Documentación / Enlaces

> [!note] Enlaces
> - `src/modules/workspaces/workflows/engine/trace.ts`, `run.ts` y `calls.ts`.
> - `src/modules/workspaces/workflows/ui/inspector/trace.ts`.
> - [[Inspeccionar nodos y ejecuciones]], [[Llamar a un workflow desde otro Canvas]].

## Implementación

> [!example]- Implementación en 0.7.1
> `WorkflowTrace` incorpora `args`: el motor guarda cada llamada resuelta a un `tool` (incluidas las páginas) y la pasa por `preview()` con los mismos topes y la redacción de claves sensibles. El inspector muestra `Argumentos` entre la entrada y las salidas. Las trazas anidadas recortan la lista a 40 nodos, conservan el total y avisan con `Se muestran N de M nodos.` sin alterar la ejecución.
