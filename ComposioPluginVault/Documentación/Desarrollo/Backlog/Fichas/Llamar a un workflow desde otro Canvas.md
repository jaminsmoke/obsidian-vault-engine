---
estado: Hecho
prioridad: Alta
area: Workflows
tipo: Mejora
esfuerzo: M
orden: 20
creado: 2026-12-08
depende_de:
  - "[[Parametrizar workflows desde las notas]]"
propuesta:
origen: Backlog inicial
cssclasses:
  - backlog
---

# Llamar a un workflow desde otro Canvas

> [!note] Estado en vault (2026-12-08)
> El Canvas de ejemplo «Archivados» (llamada con `dias: 60`) ya no está en el vault; vive en `src/modules/workspaces/workflows/fixtures/workflows/repositorios-archivados.workflow`. El paquete llamado también es fixture. Ejemplo canónico del vault: [[Workspaces/GitHub/Repositories List/Repositories List.workpage|Repositories List]].

## Contexto / Problema

> [!info] Situación al diseñar (histórico)
> Añadir un nodo **Llamar workflow**. El nodo selecciona el flujo por su identificador, le pasa entradas con nombre y entrega la salida elegida a las tarjetas que siguen.
>
> **Hoy en el código** (líneas de entonces; la feature ya está entregada)
> - No existe un nodo de llamada: los tipos son `start`, `tool`, `for`, `if`, `print` y `return` (`src/modules/workspaces/workflows/nodes/types.ts:29`, `nodes/library.ts:22-47`, `nodes/parse.ts:32-94`).
> - `readWorkflowGraph` lee un solo Canvas, rechaza más de 64 nodos y comprueba ciclos dentro de ese Canvas (`document/graph.ts:44-92`). Los ciclos entre Canvas no se contemplan.
> - `locateWorkflow(vault, id, start)` ya encuentra un Canvas por el `workflow` de su nodo `start`, entonces acotado a `Workflows/` (`canvas/locator.ts:7-40`), pero hoy solo lo usan los paneles (`ui/card.ts:65`).
> - El límite de 50 consultas es una variable local de cada `runWorkflow` (`engine/run.ts:38-43`), así que un workflow llamado tendría su propio límite.
> - Las salidas con nombre salen de los nodos `return` (`run.ts:115-119`) y `runWorkflow` devuelve el mapa `results`. El controlador publica la Base de la salida que la declare y exige que haya una sola (`engine/controller.ts:94-101`).
> - Cada herramienta se comprueba como de solo lectura antes de ejecutarse (`controller.ts:83-85`, `nodes/read-tools.ts`).

## Por qué importa

> [!warning] Impacto
> Sin llamadas, cada flujo vuelve a copiar la misma consulta (por ejemplo «listar repositorios») y cualquier arreglo hay que repetirlo en cada Canvas. Con un nodo de llamada se componen flujos pequeños, probados por separado, sin salir del Canvas nativo. Es el paso natural tras [[Parametrizar workflows desde las notas]]: sin entradas con nombre, llamar a otro flujo no tendría sentido.

## Propuesta

> [!tip] Qué haremos
> **Diseño propuesto**
> - **Nodo `call`** (familia Lógica, icono `workflow`) en `nodes/library.ts`, con tipo `CallNode` en `nodes/types.ts` y parseo en `nodes/parse.ts`:
>   ```yaml
>   type: call
>   id: contar
>   label: Repositorios sin actividad
>   workflow: github.repositorios-sin-actividad
>   with: { dias: 60 }
>   output: repositorios
>   ```
>   `with` y `output` usan las entradas y salidas con nombre de [[Parametrizar workflows desde las notas]]. La salida elegida sale por el puerto `next`. Si recibe una lista de elementos (por ejemplo después de un `for`), llama una vez por elemento, igual que hace `tool` (`run.ts:74-78`).
> - **Ejecución.** `WorkflowRuntime` (`run.ts:16-20`) gana un `call(workflowId, params)` que implementa el controlador: `locateWorkflow` → `readWorkflowGraph` → `runWorkflow` recursivo con los mismos `execute` y `assertScope` (`controller.ts:60-92`). Cada herramienta del flujo llamado sigue pasando por `isWorkflowReadTool`, así que una llamada nunca amplía lo que el workflow puede hacer.
> - **Presupuesto compartido.** El contador `requests` se convierte en un objeto `{ used, max }` que se pasa al subflujo (`run.ts:38-43`): el total entre flujo principal y llamados sigue siendo 50.
> - **Ciclos.** Antes de la primera consulta se recorre el grafo de llamadas entre Canvas y se falla con la ruta completa: «Llamada circular: a → b → a». Se añade un límite de profundidad (propuesta: 3).
> - **Fallos.** El error del nodo que falló dentro del subflujo sube con su camino: «contar › consulta: …», para mostrarlo en la tarjeta `call` y ver en qué nodo ocurrió (`WorkflowNodeState.error`, `run.ts:11-14`).
> - **Publicación.** Un flujo llamado no publica su Base: solo la publica el flujo raíz. Así se mantiene la regla de una Base por ejecución (`controller.ts:94-101`).
> - **Ejemplo de prueba.** Canvas que llama a [[Repositorios sin actividad]], pasa los resultados por un `if archived == true` y muestra el recuento en el pie de la tabla (`ui/output.ts:63`). No hay nodo de recuento y no se propone crear uno.
>
> **Pregunta abierta:** ¿el nodo `call` puede cambiar la cuenta (`account`) de las herramientas del flujo llamado? Hoy cada nodo `tool` fija su `account` (`nodes/types.ts:9`). Propongo que no: el flujo llamado usa sus propias cuentas, para que llamar a un workflow no redirija sus lecturas a otra cuenta sin que se vea.
>
> **Pregunta abierta:** ¿un flujo llamado puede publicar su propia Base cuando se llama desde otro? Propongo que no (lo indicado arriba). La alternativa es publicar siempre y relajar la regla de una Base por ejecución.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Probar un Canvas que llame a repositorios sin actividad y cuente los archivados (hoy en `src/modules/workspaces/workflows/fixtures/workflows/repositorios-archivados.workflow`).
> - [x] Señalar las llamadas circulares, por ejemplo A → B → A, antes de repetir la ejecución.
> - [x] Compartir el límite de consultas entre el flujo principal y los llamados. Si falla un subworkflow, mostrar en qué nodo ocurrió el fallo.
> - [x] El nodo `call` aparece en la paleta «Añadir nodo de workflow», se crea con un id único y el motor lo reconoce (`test/workflow-nodes.test.ts`, caso de la paleta).
> - [x] Un flujo no puede pasar de 50 consultas en total entre el flujo principal y los llamados.
> - [x] Una cadena A → B → A, o una profundidad mayor que el límite, se rechaza antes de la primera consulta con el camino completo en el mensaje.
> - [x] Las herramientas de un flujo llamado siguen exigiendo la etiqueta explícita de solo lectura.
> - [x] Un flujo llamado no publica Base; solo lo hace el flujo raíz (o lo que se decida en la pregunta abierta).
> - [x] Pruebas en `test/workflows.test.ts`: llamada correcta con parámetros, ciclo, presupuesto compartido y fallo anidado.

## Plan / Tareas

> [!abstract] Pasos
> <!-- Pasos de implementación, en orden. -->
>
> - [x] Esperar a [[Parametrizar workflows desde las notas]] (entradas con nombre y validación en `engine/inputs.ts`).
> - [x] Añadir `CallNode` en `nodes/types.ts`, `nodes/parse.ts` y `nodes/library.ts` (título, icono, tamaño, `createNodeText`, `nodeDetail` en `ui/appearance.ts:28-38`).
> - [x] Refactorizar el contador de consultas de `runWorkflow` a un presupuesto compartido (`engine/run.ts:38-43`).
> - [x] Añadir `call` a `WorkflowRuntime` y al caso `call` de `visit` (`run.ts:60-130`), con soporte para entrada en lista.
> - [x] Implementar `call` en `WorkflowController`: localizar, leer el grafo, comprobar ciclos y profundidad antes de ejecutar y ejecutar el subflujo con el mismo `assertScope`.
> - [x] Construir el mensaje de error anidado y mostrarlo en la tarjeta (`ui/card.ts`).
> - [x] Crear un Canvas de ejemplo con `call` y sus pruebas (entonces bajo `Workflows/GitHub/`; hoy fixture `repositorios-archivados.workflow`).
> - [x] Documentar el nodo en `Workflows en Canvas`.

## Verificación

> [!success] Antes de cerrar
> - [x] Tests pasan
> - [x] Build OK
> - [x] Probado en Obsidian
> - [x] Docs / changelog actualizados
> - [ ] Revisión de seguridad (si aplica)

## Documentación / Enlaces

> [!note] Enlaces
> **Depende de:** [[Parametrizar workflows desde las notas]]
>
> - [[Workflows en Canvas]]
> - [[Paneles/Repositorios sin actividad|Panel legado]] · fixtures de llamada / umbral
> - [[Workspaces/GitHub/Repositories List/Repositories List.workpage|Repositories List]]
> - Relacionada: [[Inspeccionar nodos y ejecuciones]]

## Implementación

> [!example]- Implementado en 0.5.7
> ### Resumen de lo implementado
> El nodo `call` ejecuta otro workflow por su identificador, con `with` para pasar entradas (literales o `{{item.campo}}`) y `output` para elegir la salida que sigue por el puerto `next`; después de un `for` se repite una vez por elemento. El presupuesto de 50 consultas es un objeto compartido que se pasa al subflujo, así que el total entre flujo principal y llamados no cambia. Antes de la primera consulta se valida la cadena: una llamada circular o de más de 3 workflows se rechaza con el camino completo. El flujo llamado usa sus propias cuentas, exige la etiqueta de lectura en cada herramienta, no publica Base y sus estados no se mezclan con los del flujo raíz. Un fallo del subflujo llega como `llamar › consulta: …`.
>
> ### Archivos / commits / PR
> - `src/modules/workspaces/workflows/engine/calls.ts` (nuevo), `engine/run.ts`, `engine/controller.ts`, `nodes/types.ts`, `nodes/parse.ts`, `nodes/library.ts`, `canvas/locator.ts`, `canvas/insert.ts`, `canvas/commands.ts`, `ui/appearance.ts`.
> - Tests: `test/workflows.test.ts` (seis casos nuevos, incluido el Canvas de ejemplo) y `test/workflow-nodes.test.ts` (paleta).
> - `Workflows en Canvas.md`, `release-notes.md` y el Canvas Archivados (migrado a fixture `repositorios-archivados.workflow`).
>
> ### Decisiones y desviaciones
> - El flujo llamado no cambia de cuenta: cada `tool` usa la suya (pregunta abierta de la ficha).
> - Un flujo llamado no publica Base; solo el raíz, para mantener una Base por ejecución.
> - Sin `output`, el nodo entrega todas las salidas por su nombre.
> - La profundidad máxima es 3 workflows contando el raíz.
> - Los estados de los nodos del subflujo no se pintan en el Canvas raíz (evita colisiones de id); el error sí sube con su camino.
>
> ### Verificación real (2026-12-08)
> Build 0.5.7 instalado en la bóveda. Ejecutado el Canvas de ejemplo desde Obsidian: el nodo `call` devolvió **20 elementos**, el `for` los recorrió y la condición dejó **0 archivados**, así que la tabla mostró «Sin resultados». Sin errores en la consola. Captura revisada con `dev:screenshot`.
>
> ### Empty state (0.5.10)
> Una lista vacía en el `print` ya no dice «Sin resultados». Usa el patrón `composio-empty`: título «Ningún resultado en «{label}» con estos criterios.» (o sin etiqueta) y pista «La consulta terminó bien; no hay filas que mostrar.». Si el nodo o el subflujo fallan, la tarjeta sigue mostrando el error (`composio-block-error` / `llamar › …`) y no el empty state. Helper `emptyPrintCopy` + `test/workflow-output.test.ts`.
>
> ### Pendiente / seguimiento
> - [[Inspeccionar nodos y ejecuciones]] puede mostrar la traza de un flujo llamado.
>
> ### Fecha de cierre y versión
> 2026-12-08 · 0.5.7 (nodo `call`); empty state · 0.5.10
