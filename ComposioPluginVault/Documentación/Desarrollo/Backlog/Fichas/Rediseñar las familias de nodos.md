---
estado: Hecho
prioridad: Alta
area: Workflows
categoria: UX/UI
tipo: Mejora
esfuerzo: M
orden: 725
creado: 2026-12-10
cerrado: 2026-12-10
depende_de:
  - "[[Revisar el catálogo y el propósito de los nodos de workflow]]"
  - "[[Diseñar una cabecera por tipo de nodo]]"
propuesta: P115
origen: Revisión del backlog y de las familias en 0.7.12; solo la familia event convence
cssclasses:
  - backlog
---

# Rediseñar las familias de nodos

> [!note] Cierre 2026-12-10
> Verificado en Obsidian: la paleta pide familia y destino, la tarjeta muestra «Llamada · Herramienta» y «Llamada · Workflow», y el cambio de destino conserva `id`, etiqueta, posición y conexiones. Deshacer recuperó la herramienta y su paginación. También se comprobó en un `.canvas`. El editor integrado no mostraba la familia en Llamada; se corrigió en `editor/scene.ts`. La muestra de los diez tipos y los otros dos workflows pasan a [[Documentar la arquitectura de workspaces y workflows|P119]].

> [!success] Decisión 2026-12-10
> Cinco familias: **Evento**, **Llamada**, **Control**, **Variable** y **Salida**. `tool`, `call`, `dataview` y `templater` pasan a ser destinos de una sola familia **Llamada**. Los tipos guardados siguen siendo `tool`, `call`, `dataview` y `templater`; no hay migración de documentos. Cambiar el destino de una llamada reescribe el `type` de esa tarjeta y conserva su `id`, su etiqueta y su posición. El puerto de salida es genérico y el tipo real se ve después de ejecutar. Los workflows empiezan solo con destinos de lectura; la escritura queda para [[Permitir llamadas de escritura en workflows|P118]].

## Contexto / Problema

> [!info] Situación actual
> `nodes/library.ts` declara cuatro familias: `event`, `tool`, `logic` y `output`. Solo `event` responde a una idea clara: los nodos que arrancan el flujo, homólogos a los eventos de Unreal.
>
> Las otras tres agrupan tipos por cómo están hechos, no por lo que hacen:
>
> | Familia | Tipos | Problema |
> | --- | --- | --- |
> | `tool` | `tool`, `dataview`, `templater` | Mezcla una llamada a Composio, una consulta de la bóveda y una creación de notas. |
> | `logic` | `if`, `for`, `set`, `call` | Mezcla control de flujo, estado de la ejecución y llamada a otro workflow. |
> | `output` | `print`, `return` | Mezcla presentación terminal y publicación de una salida. |
>
> La interfaz arrastra el problema. La cabecera muestra la familia (`ui/card/appearance.ts:19`), así que Dataview se lee como «Herramienta» y una llamada como «Lógica». La paleta solo añade la familia al detalle (`ui/node-picker.ts:22`). En el Canvas, el color se asigna por familia (`canvas/insert.ts:28`), de modo que tipos con propósitos distintos comparten color.
>
> La familia es solo presentación: los `.workflow` guardan `type: tool`, `type: call`, `type: dataview` o `type: templater`. El rediseño no debe tocarlos.

## Por qué importa

> [!warning] Impacto
> - El usuario no reconoce de un vistazo qué hace cada nodo, que es el objetivo del aspecto de grafo de P102 y P108.
> - `tool` y `call` hacen lo mismo en distinto grado: ejecutar algo y usar su resultado. Separarlos en dos familias oculta esa relación.
> - Los nombres «Herramienta», «Lógica» y «Resultado» no describen la intención del nodo.
> - Cada tipo nuevo obliga a decidir en qué cajón encaja sin una regla escrita.

## Propuesta

> [!tip] Qué haremos
> Agrupar por **intención en el flujo**. Estas son las cinco familias aprobadas:

| Familia | Tipos | Qué comparten |
| --- | --- | --- |
| **Evento** | `event` | Arrancan una ejecución. Se mantiene tal cual. |
| **Llamada** | `tool`, `call`, `dataview`, `templater` | Ejecutan algo fuera del grafo y devuelven su resultado. |
| **Control** | `if`, `for` | Deciden o repiten pasos del flujo. |
| **Variable** | `set` | Guardan un valor durante la ejecución. |
| **Salida** | `print`, `return` | Presentan o publican el resultado. |

### La familia Llamada

Un solo nodo de llamada con un destino elegido dentro. La paleta pide primero la familia y después el destino ([[Agrupar la paleta de nodos por familia|P116]]):

| Destino | Tipo guardado | Configuración | Salida |
| --- | --- | --- | --- |
| Herramienta de Composio | `tool` | `tool`, `args`, cuenta, `paginate` | JSON libre |
| Workflow | `call` | `workflow`, `with`, `output` | La salida del destino |
| Consulta de Dataview | `dataview` | `query`, `limit`, `origin` | Lista de filas |
| Crear nota con Templater | `templater` | `template`, `folder`, `name`, `open` | Ruta o lista de rutas |

- La tarjeta muestra «Llamada · Workflow», «Llamada · Herramienta», etc. El formulario del inspector conserva los campos de cada destino. La validación del contrato del destino (entradas, salidas y `output`) queda en [[Guiar la configuración de los nodos que llaman a otro workflow|P114]].
- El puerto de salida es **genérico**. El editor no puede conocer el tipo antes de ejecutar: el catálogo de Composio solo declara la entrada y el resultado es JSON libre. La traza muestra lista, texto, número u objeto cuando termina. Los pines exactos quedan en [[Puertos tipados y conexiones validadas|P105]].
- Los workflows solo ofrecen destinos de lectura en esta fase. Templater mantiene su permiso propio. La tarjeta puede indicar «solo lectura» o «escribe» en el destino.

### Cambiar el destino de una llamada

Los cuatro destinos se pueden cambiar entre sí. Todos tienen una entrada de ejecución y una salida de ejecución, así que el grafo no cambia de forma.

Al confirmar el cambio:

- Se reescribe el `type` de esa tarjeta (`tool`, `call`, `dataview` o `templater`). No se crea otra tarjeta.
- Se conservan el `id`, la `label` y la posición.
- Se borran los campos del destino anterior y se añaden los del nuevo. `patchCardText` elimina las claves con valor `undefined` (`document/rewrite.ts`) y `parseWorkflowNode` valida el nodo completo antes de guardar.
- Las conexiones se conservan porque el `id` no cambia. La flecha de ejecución sigue. El pin de lista se recalcula: si el destino nuevo no produce una lista, el pin de lista desaparece. Si una conexión queda inválida, se señala según [[Puertos tipados y conexiones validadas|P105]].
- El borrador sin guardar del destino anterior se descarta.
- El cambio entra en deshacer y rehacer del editor, como la migración de `start` a `event`.

| Destino anterior | Campos que se borran |
| --- | --- |
| `tool` | `tool`, `account`, `args`, `paginate` |
| `call` | `workflow`, `with`, `output` |
| `dataview` | `query`, `limit`, `origin` |
| `templater` | `template`, `folder`, `name`, `open` |

Se pide confirmación antes de guardar porque se pierde la configuración del destino anterior. Un destino futuro con puertos distintos necesitará su propia regla de compatibilidad.

El cambio afecta a:

- `nodes/library.ts`: `NodeFamily`, `nodeFamilies` y la asignación de los diez tipos.
- `core/i18n/es.ts` y `en.ts`: etiquetas de familia y de destino.
- `ui/card/appearance.ts`: familia y destino en la cabecera.
- `ui/node-picker.ts`: familia y destino en la paleta (P116).
- `ui/inspector/`: un selector de destino que abre el formulario existente; el contrato y su validación son P114.
- `canvas/insert.ts` y la cabecera del editor: el color (P117).
- `docs/workflows.md` y la guía del vault.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Cada uno de los diez tipos pertenece a una de las cinco familias y la regla está escrita.
> - [x] Existe una sola familia «Llamada»: la paleta pide familia y destino, y el inspector permite cambiar de destino sin crear otra tarjeta.
> - [x] Cambiar el destino conserva `id`, `label` y posición, reescribe `type` y borra los campos del destino anterior. Deshacer recupera el `type` y la configuración anteriores.
> - [x] La cabecera de la tarjeta muestra la familia y el destino; una consulta de Dataview ya no se lee como «Herramienta» ni una llamada como «Lógica».
> - [x] Los cuatro destinos conservan su configuración, su validación y su mensaje de error.
> - [x] El puerto de salida de una llamada es genérico; la traza muestra el tipo real y el editor no inventa un tipo antes de ejecutar.
> - [x] Los workflows solo ofrecen herramientas de lectura y Templater sigue necesitando su permiso.
> - [x] En `Repositories List`, el cambio de destino conservó tipos, posiciones y conexiones; deshacer restauró la configuración. La ejecución no se lanzó.
> - [x] La guía de workflows describe las cinco familias y los cuatro destinos.
> - [x] `bun test`, `bun run build` y `bun run lint` pasan.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Cambiar `NodeFamily`, `nodeFamilies` y la asignación de los diez tipos.
> - [x] Ajustar las etiquetas de i18n en español e inglés.
> - [x] Añadir el destino de llamada a la tarjeta y al inspector, reutilizando los formularios actuales.
> - [x] Implementar el cambio de destino como reescritura de la tarjeta, con confirmación y validación del nodo completo.
> - [x] Dejar un puerto de salida genérico y registrar el tipo en la traza.
> - [x] Agrupar la paleta por familia y destino (el resto de P116 sigue pendiente).
> - [x] Actualizar la guía de workflows.
> - [x] Comprobar en Obsidian `Repositories List` y un canvas de prueba; los otros dos workflows pasan a P119.

## Verificación

> [!success] Antes de cerrar
> - [ ] Una muestra con los diez tipos se lee por familia y por destino en claro y oscuro. Se hará en [[Documentar la arquitectura de workspaces y workflows|P119]].
> - [x] El workflow de ejemplo abre y conserva el grafo; la ejecución no se lanzó.
> - [x] Tests, build y lint en verde.

## Documentación / Enlaces

> [!note] Enlaces
> - `src/modules/workspaces/workflows/nodes/library.ts`, `nodes/types.ts`, `ui/card/appearance.ts`, `ui/node-picker.ts`, `ui/inspector/` y `canvas/insert.ts`.
> - `src/modules/workspaces/workflows/editor/wasm/native/header.cpp` (acentos por tipo).
> - [[Revisar el catálogo y el propósito de los nodos de workflow|P110]], [[Diseñar una cabecera por tipo de nodo|P108]] y [[Distinguir los disparadores en el editor de workflows|P109]].
> - [[Guiar la configuración de los nodos que llaman a otro workflow|P114]], [[Agrupar la paleta de nodos por familia|P116]], [[Usar una sola paleta para familias y tipos|P117]], [[Permitir llamadas de escritura en workflows|P118]] y [[Documentar la arquitectura de workspaces y workflows|P119]].

## Implementación

> [!example]- Implementación 2026-12-10 — pendiente de verificación visual
> **Familias.** `NodeFamily` pasa a `event | call | control | variable | output`. `tool`, `call`, `dataview` y `templater` comparten `call`; `if` y `for` comparten `control`; `set` usa `variable`; `print` y `return` usan `output`.
>
> **Paleta.** `ui/node-picker.ts` pide primero la familia y después el tipo o el destino. La familia Llamada muestra sus cuatro destinos. El resto de la búsqueda global y las pruebas del componente quedan en [[Agrupar la paleta de nodos por familia|P116]].
>
> **Inspector.** `ui/inspector/forms/call-destination.ts` añade el selector «Destino de la llamada» para los cuatro tipos. `nodes/call-destination.ts` construye el parche: reescribe `type`, borra los campos del destino anterior, conserva `id` y `label` y valida con `parseWorkflowNode`. El guardado conserva la posición porque solo cambia el texto de la tarjeta. P114 puede añadir el contrato en este formulario.
>
> **Cabecera.** `ui/card/appearance.ts` muestra «Llamada · Workflow», «Llamada · Dataview», etc. La hoja de estilos cubre las cinco familias. El editor integrado usa `editor/scene.ts`; se añadió la misma línea de familia y destino y se acortó «Herramienta de Composio» a «Herramienta» solo en la cabecera.
>
> **Pruebas.** 716 pass, 0 fail, 2614 expectativas; build y lint en verde. `main.js` 1.5 mb.
>
> **Verificación visual 2026-12-10.** Se abrió `Workspaces/GitHub/Repositories List/Flujo.workflow`. La paleta mostró Evento, Llamada (con sus cuatro destinos), Control, Variable y Salida. La tarjeta mostró «Llamada · Herramienta»; al cambiar el destino a Workflow mostró «Llamada · Workflow». El archivo conservó `x: 340`, `y: 0`, `id: consulta`, `label: Listar repositorios` y las dos aristas; deshacer restauró `type: tool`, `tool` y `paginate`. En un canvas de prueba, la cabecera mostró «Llamada · Herramienta» y «Llamada · Workflow»; el cambio de destino conservó el id del nodo, la etiqueta y `x: 0`, `y: 0`. Falta la muestra de los diez tipos, que se hará con la documentación de P119.
