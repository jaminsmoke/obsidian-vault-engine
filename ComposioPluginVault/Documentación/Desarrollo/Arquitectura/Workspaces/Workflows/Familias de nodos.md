---
tags:
  - composio
  - desarrollo
  - arquitectura
  - workflows
  - nodos
---
# Familias de nodos

> [!summary] La regla
> Cinco familias por **intención en el flujo**: Evento, Llamada, Control, Variable y Salida. La familia es presentación: el archivo guarda el `type` real (`tool`, `call`, `dataview`, etc.).

## Índice de familias y tipos

Cada familia vive en su carpeta bajo `Familias/`, con su documento principal y un documento por tipo. Por ahora son andamios que fijan el sitio y enlazan de vuelta; su contenido se rellena poco a poco. Esta nota sigue siendo el índice y la regla general.

| Familia | Documento | Tipos |
| --- | --- | --- |
| Evento | [[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Familias/Evento/Evento\|Evento]] | [[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Familias/Evento/Inicio\|Inicio]] (`event`) |
| Llamada | [[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Familias/Llamada/Llamada\|Llamada]] | [[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Familias/Llamada/Herramienta\|Herramienta]] (`tool`) · [[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Familias/Llamada/Workflow\|Workflow]] (`call`) · [[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Familias/Llamada/Dataview\|Dataview]] (`dataview`) · [[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Familias/Llamada/Templater\|Templater]] (`templater`) |
| Control | [[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Familias/Control/Control\|Control]] | [[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Familias/Control/Condición\|Condición]] (`if`) · [[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Familias/Control/Para cada elemento\|Recorrer lista]] (`for`) |
| Variable | [[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Familias/Variable/Variable\|Variable]] | [[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Familias/Variable/Asignar variable\|Asignar variable]] (`set`) |
| Salida | [[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Familias/Salida/Salida\|Salida]] | [[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Familias/Salida/Mostrar\|Mostrar]] (`print`) · [[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Familias/Salida/Devolver\|Devolver]] (`return`) |

## Las cinco familias

| Familia | Tipos guardados | Color de Canvas | Iconos | Qué hace |
| --- | --- | --- | --- | --- |
| **Evento** | `event` | `6` · purple | `zap`, `file-clock`, `radio`, `history` | Inicia una ejecución. |
| **Llamada** | `tool`, `call`, `dataview`, `templater` | `5` · cyan | `plug`, `workflow`, `database`, `file-plus` | Ejecuta algo fuera del grafo y devuelve su resultado. |
| **Control** | `if`, `for` | `3` · orange | `git-branch`, `repeat` | Decide o repite pasos. |
| **Variable** | `set` | `2` · yellow | `variable` | Guarda un valor durante la ejecución. |
| **Salida** | `print`, `return` | `4` · green | `list-tree`, `log-out` | Presenta o publica el resultado. |

> [!info] Color y tema
> El número (`6`, `5`, `3`, `2`, `4`) es el color de la tarjeta en Canvas. La hoja de estilos usa las variables del tema (`--color-purple`, `--color-cyan`, `--color-orange`, `--color-yellow`, `--color-green`), así que el tono exacto cambia con el tema claro u oscuro. El editor integrado pinta el acento de cada tipo en la cabecera.

## Los cuatro destinos de Llamada

| Destino | `type` | Campos | Salida |
| --- | --- | --- | --- |
| Herramienta de Composio | `tool` | `tool`, `account`, `args`, `paginate` | JSON libre. |
| Workflow | `call` | `workflow`, `with`, `output` | La salida del workflow llamado. |
| Consulta de Dataview | `dataview` | `query`, `limit`, `origin` | Lista de filas. |
| Crear nota con Templater | `templater` | `template`, `folder`, `name`, `open` | Ruta o lista de rutas. |

Cambiar de destino:

- Reescribe el `type` de la misma tarjeta.
- Conserva `id`, `label` y posición.
- Borra los campos del destino anterior y añade los del nuevo.
- Conserva las conexiones porque el `id` no cambia.
- Entra en deshacer y rehacer del editor integrado.

## Cabeceras

La tarjeta HTML muestra una línea pequeña con la familia y, en Llamada, el destino:

```text
Llamada · Herramienta
Listar repositorios
github · List repositories
```

En el editor integrado, la cabecera muestra el título, el detalle y una línea de anotación. P115 añadió la línea `Llamada · Destino` a `editor/scene.ts` y acortó «Herramienta de Composio» a «Herramienta» solo en la cabecera.

| Familia | Tarjeta HTML | Editor integrado | Ejemplo |
| --- | --- | --- | --- |
| Evento | `Evento · Manual` | `Manual` | Evento · Manual |
| Llamada | `Llamada · Destino` | `Llamada · Destino` | Llamada · Herramienta, Llamada · Workflow |
| Control | `Control` | `Condición` | Control |
| Variable | `Variable` | `Asignar variable` | Variable |
| Salida | `Salida` | `Devolver repositorios` | Salida |

> [!note] Diferencia pendiente
> La tarjeta HTML muestra la familia en las cinco. El editor integrado solo la muestra en Llamada; en las otras cuatro, el título del tipo ya nombra la familia. Unificar esa línea en el editor integrado es una mejora de presentación pendiente.

## Imágenes

> [!note] Esquemas
> Estas imágenes son esquemas de la cabecera con los textos, iconos y colores del diseño. No son capturas de Obsidian. La muestra de los diez tipos y las capturas reales quedan en [[Documentación/Desarrollo/Backlog/Fichas/Documentar la arquitectura de workspaces y workflows|P119]].

### Evento

![[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Imagenes/Evento.svg]]

### Llamada

![[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Imagenes/Llamada.svg]]

### Control

![[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Imagenes/Control.svg]]

### Variable

![[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Imagenes/Variable.svg]]

### Salida

![[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Imagenes/Salida.svg]]

## Cómo se añade un tipo

1. Elegir la familia por la intención, no por la implementación.
2. Añadir el `type` a `WorkflowNode` y a `nodeLibrary` con título, icono, prefijo, ayuda y tamaño.
3. Asignar el color de familia en `nodeFamilies` y la hoja de estilos.
4. Añadir el formulario del inspector y la validación del destino.
5. Actualizar la paleta, la cabecera y esta nota.
6. Añadir pruebas del nodo, del cambio de destino (si aplica) y de la cabecera.

## Código

- `src/modules/workspaces/workflows/nodes/library.ts`: familias, colores, iconos y tipos.
- `src/modules/workspaces/workflows/nodes/call-presentation.ts`: destinos y etiquetas cortas.
- `src/modules/workspaces/workflows/nodes/call-destination.ts`: parche de cambio de destino.
- `src/modules/workspaces/workflows/ui/card/appearance.ts`: cabecera HTML.
- `src/modules/workspaces/workflows/editor/scene.ts`: cabecera del editor integrado.
- `src/modules/workspaces/workflows/ui/styles.css`: colores de familia.

## Enlaces

- [[Documentación/Desarrollo/Arquitectura/Workspaces/Workspaces|Workspaces]].
- [[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Workflows|Workflows]].
- [[Documentación/Desarrollo/Arquitectura/Workspaces/Workpages/Workpages|Workpages]].
- [[Documentación/Desarrollo/Backlog/Fichas/Rediseñar las familias de nodos|P115]].
- [[Documentación/Desarrollo/Backlog/Fichas/Agrupar la paleta de nodos por familia|P116]] y [[Documentación/Desarrollo/Backlog/Fichas/Guiar la configuración de los nodos que llaman a otro workflow|P114]].
