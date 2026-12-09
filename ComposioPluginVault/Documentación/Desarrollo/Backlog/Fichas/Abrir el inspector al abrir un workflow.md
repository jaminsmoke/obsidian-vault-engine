---
estado: Hecho
prioridad: Alta
area: Workflows
categoria: UX/UI
tipo: Bug
esfuerzo: S
orden: 665
creado: 2026-12-09
cerrado: 2026-12-09
depende_de:
  - "[[Inspeccionar nodos y ejecuciones]]"
propuesta: P101
origen: Revisión del árbol de src con el usuario
cssclasses:
  - backlog
---

# Abrir el inspector al abrir un workflow

## Contexto / Problema

> [!info] Situación actual
> El inspector ya existe: es la vista `WorkflowInspectorView` (`composio-workflow-inspector`), registrada con `registerView` en `src/main.ts`. Vive en el **sidebar derecho**, en su propia pestaña, en el mismo sidebar donde está la pestaña del panel de Composio (`composio-tools-view`, `ComposioView`). No es una ventana flotante ni una vista del área central: es otra pestaña de ese sidebar.
>
> Hoy solo aparece si se pulsa **Inspeccionar** en una tarjeta o se lanza el comando **Inspeccionar el workflow del Canvas activo**. `plugin.inspectWorkflow()` pide una hoja al sidebar derecho con `getRightLeaf`, le cambia la vista y hace `revealLeaf`.
>
> Al abrir un `.workflow` no pasa nada: no hay escucha de `active-leaf-change` ni de `file-open`. Y cuando se abre desde el comando, `revealLeaf` puede dar el foco al sidebar mientras el Canvas queda en segundo plano, que es lo que se ve como «no se abre bien».

## Por qué importa

> [!warning] Impacto
> Revisar un workflow es el trabajo principal del plugin, y hoy empieza con dos pasos manuales. Si la pestaña no aparece, el usuario no sabe que existe, y el sidebar derecho parece tener solo el panel de Composio.

## Propuesta

> [!tip] Qué haremos
> - No crear nada nuevo: **enseñar la pestaña del inspector en el sidebar derecho**, la que ya existe, junto a la pestaña de Composio. No se abre otra ventana ni una pestaña en el área central.
> - Escuchar el cambio de hoja activa: si el archivo es un `.workflow` (o un `.canvas` dentro de `Workflows/`), fijar el destino del inspector a ese archivo y mostrar su pestaña. El nodo no se elige solo: lo elige la selección del Canvas.
> - Reutilizar la pestaña del inspector si ya está abierta; si no, pedir una hoja al sidebar derecho.
> - Enseñarlo sin robar el foco: revelar la pestaña sin activarla, para que el workflow siga con el teclado.
> - Elegir un nodo en la lista del inspector lo selecciona también en el workflow, y al revés.
> - Fuera de un workflow, la pestaña no se queda abierta.
> - Un ajuste para desactivarlo, y respetar que el usuario lo haya cerrado: no reabrir hasta que cambie el workflow activo.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Abrir un workflow muestra el inspector con ese workflow cargado y, sin selección en el Canvas, la vista del workflow (lista y estado, sin formulario de nodo).
> - [x] El inspector sale en el sidebar derecho, en su pestaña, junto a la de Composio; no se abre una ventana flotante ni una pestaña en el área central.
> - [x] El workflow conserva el foco y el teclado; la pestaña del inspector no se duplica.
> - [x] Elegir un nodo en la lista del inspector lo selecciona también en el workflow.
> - [x] Con otro archivo activo (una nota), el inspector se cierra.
> - [x] Cerrar el panel no provoca que se vuelva a abrir solo, salvo al entrar en otro workflow.
> - [x] Con otro tipo de archivo activo no se abre nada.
> - [x] El ajuste permite apagar la apertura automática.
> - [x] Elegir un nodo en el Canvas cambia el inspector a ese nodo; al deseleccionar, vuelve la vista del workflow.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Añadir la escucha de `active-leaf-change` y la comprobación de extensión.
> - [x] Separar «mostrar la pestaña» de «enfocar» en `inspectWorkflow`, reutilizando la hoja existente.
> - [x] Recordar el cierre manual por sesión y por ruta.
> - [x] Añadir el ajuste y su texto en español e inglés.
> - [x] Probar con «Repositories List» y «Cobertura de herramientas».
> - [x] Seguir la selección del Canvas: envolver `updateSelection` y leer `canvas.selection`.
> - [x] Volver a la vista del workflow cuando no hay selección (`setTarget` con `null`).

## Verificación

> [!success] Antes de cerrar
> - [x] Tests pasan (676, sin fallos)
> - [x] Build OK
> - [x] Probado en Obsidian con captura
> - [x] Docs / changelog actualizados (`docs/workflows.md` y notas 0.6.13)
> - [x] Revisión de seguridad (sin datos de la bóveda en el panel)

## Documentación / Enlaces

> [!note] Enlaces
> - `src/main.ts` (`inspectWorkflow`, `activateView`, `registerView`).
> - `src/modules/workspaces/workflows/ui/inspector/inspector.ts` (`setTarget`, `onOpen`).
> - `src/ui/view/tab.ts` (`VIEW_TYPE` de la pestaña de Composio, en el mismo sidebar).
> - [[Inspeccionar nodos y ejecuciones]], [[Ver la traza del nodo seleccionado en el Canvas]].

## Implementación

> [!example]- Implementación en 0.6.13
> El inspector ya era una pestaña del sidebar derecho (`composio-workflow-inspector`), junto a la de Composio (`composio-tools-view`). Ahora se enseña sola al abrir un workflow, sin abrir ventana ni pestaña nueva y sin mover el foco del teclado.
>
> - `ui/inspector/open-policy.ts` (nuevo): `isWorkflowGraphPath` acepta `.workflow` en cualquier carpeta y `.canvas` solo bajo `Workflows/` o `Workspaces/`; `shouldShowInspector` decide según el ajuste, el workflow actual y los cierres del usuario. 8 tests.
> - `src/main.ts`: escucha `active-leaf-change` y enseña la pestaña; `layout-change` apunta en `inspectorDismissed` el workflow cuya pestaña se cerró; `setActiveLeaf(leaf, { focus: false })` selecciona la pestaña sin quitar el foco al Canvas; el sidebar se expande si estaba plegado.
> - Ajuste **Abrir el inspector con el workflow** (`inspectorOnOpen`, activo por defecto) en Ajustes → Vista, en español e inglés.
> - Corregido de paso: Obsidian restaura las vistas del lateral de forma diferida, así que `leaf.view` no era la del inspector hasta cargarla. `inspectorView()` la carga antes de `setTarget`; esto también arregla el comando manual, que podía quedar en el estado vacío.
>
> - **Selección del Canvas** (segunda pasada): `canvas/selection.ts` lee `canvas.selection` y envuelve `updateSelection` en la instancia —Obsidian no expone evento y `selectionChanged` es un booleano—, con restauración al descargar. `selectedWorkflowNodeId` exige una única tarjeta y saca el `id` del bloque; 5 tests. Con la pestaña del inspector abierta, elegir un nodo la cambia a ese nodo; deseleccionar (`null`) vuelve a la vista del workflow.
> - El Canvas puede restaurarse como vista diferida: `watchCanvas` carga la hoja (`isDeferred` / `loadIfDeferred`) antes de leer `view.canvas`.
> - `setTarget` acepta `null` para limpiar el nodo y ya no relee el archivo cuando el grafo es el mismo.
> - `loadGraph` ya no elige el primer nodo: solo conserva el elegido si sigue existiendo. Al abrir un workflow no hay nodo; aparece cuando se selecciona uno.
> - **Selección en los dos sentidos**: `selectWorkflowNode` (en `canvas/selection.ts`) busca la tarjeta del nodo y llama a `selectOnly`; el botón de la lista del inspector la usa y así el workflow marca el mismo nodo. `setTarget` no vuelve a pintar si el nodo no cambia.
> - **Fuera de un workflow se cierra**: al activar una nota u otro archivo, `hideInspector` retira la pestaña. Si no hay archivo activo (por ejemplo, al pulsar dentro del propio panel), no se toca.
> - **Lenguaje**: los textos de esta función ya no dicen «Canvas»; hablan del workflow. Se ajustaron el comando, el estado vacío, el botón de guardar, los avisos y los errores del motor, y sus tests.
>
> Comprobado en Obsidian: abrir «Repositories List» dejó **una** pestaña del inspector en el sidebar derecho (misma fila de pestañas que Composio), activa, cargada con los tres nodos y con el foco del teclado en el Canvas. Cerrarla y volver al Canvas no la reabrió; abrir «Cobertura de herramientas» sí. Sin pestañas nuevas en el área central. Al abrir, el panel mostró la lista de los tres nodos sin formulario. Un clic en «Devolver repositorios» dentro del panel marcó esa tarjeta en el workflow (`consulta-card` en la prueba del nodo anterior). Abrir una nota cerró la pestaña del inspector; volver al workflow la abrió otra vez, sin nodo. Seleccionar «Listar repositorios» en el Canvas puso el inspector en ese nodo; deseleccionar lo dejó sin formulario, con la lista del workflow; seleccionar «Devolver repositorios» lo cambió a ese nodo.
>
> ### Pendiente / seguimiento
> - Anotar el ajuste y el comportamiento en la documentación y en las notas de release al publicar.
> - No quedan `.canvas` sueltos en la bóveda para probar el caso de Canvas dentro de `Workflows/`.
>
> ### Fecha de cierre y versión
> 2026-12-09 · 0.6.13
>
> Release: <https://github.com/jaminsmoke/obsidian-composio-tools/releases/tag/0.6.13> · workflow Release en `success`, con `main.js` (552 826 bytes), `manifest.json`, `styles.css` y `versions.json`.
