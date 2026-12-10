---
tags:
  - composio
  - desarrollo
  - arquitectura
  - workflows
---
# Workflows

> [!summary] En una frase
> Un workflow es un archivo `.workflow` con tarjetas y flechas compatible con Canvas; el plugin lee las tarjetas como nodos YAML y las flechas como el orden de ejecución. Vive dentro de un workspace, junto a su manifiesto.

## Formato

```json
{
  "composioWorkflowVersion": 1,
  "nodes": [
    {
      "id": "consulta-card",
      "type": "text",
      "x": 340,
      "y": 0,
      "width": 400,
      "height": 200,
      "text": "```composio-workflow\ntype: tool\nid: consulta\nlabel: Listar repositorios\ntool: GITHUB_LIST_REPOSITORIES_FOR_THE_AUTHENTICATED_USER\nargs: {}\n```"
    }
  ],
  "edges": [
    {
      "id": "e1",
      "fromNode": "inicio-card",
      "toNode": "consulta-card",
      "fromSide": "right",
      "toSide": "left",
      "toEnd": "arrow"
    }
  ]
}
```

- **`.workflow`**: formato propio, con `composioWorkflowVersion: 1`. Se abre con la vista de grafo del plugin.
- **`.canvas`**: formato nativo de Obsidian. El plugin lo lee igual, sin exigir la versión.
- **Nodo**: tarjeta de texto con un bloque `composio-workflow` en YAML. El `id` es único dentro del workflow.
- **Arista**: `fromNode` y `toNode` apuntan a los `id` de las tarjetas. El orden de ejecución sigue las aristas.
- **Posición**: `x`, `y`, `width` y `height` son del Canvas. Cambiar de destino conserva la posición.

> [!note] Esquema
> Las imágenes de esta nota son esquemas con los textos, iconos y colores del diseño, como las de [[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Familias de nodos|Familias de nodos]]. No son capturas de Obsidian; las capturas reales quedan para [[Documentación/Desarrollo/Backlog/Fichas/Documentar la arquitectura de workspaces y workflows|P119]].

![[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Imagenes/Flujo completo.svg]]

El flujo del ejemplo `Repositories List`: `inicio-card` → `consulta-card` → `salida-card`. Las aristas `e1` y `e2` fijan el orden; la posición de cada tarjeta en el lienzo no lo altera.

## Tarjeta

```yaml
type: tool
id: consulta
label: Listar repositorios
tool: GITHUB_LIST_REPOSITORIES_FOR_THE_AUTHENTICATED_USER
args: {}
```

- `type` elige el nodo y su familia. Ver [[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Familias de nodos|Familias de nodos]].
- `id` identifica la tarjeta y sus conexiones. No cambia al cambiar de destino.
- `label` es el título visible. Si falta, se usa el título del tipo.
- Los campos propios dependen del tipo: `tool`, `workflow`, `query`, `template`, `op`, etc.

![[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Imagenes/Tarjeta.svg]]

La misma tarjeta vista por dentro y por fuera: el bloque `composio-workflow` es la fuente, y la cabecera HTML (`Llamada · Herramienta` + etiqueta) se construye desde él. Ver la cabecera detallada en [[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Familias de nodos|Familias de nodos]].

## Editor

- **Vista integrada:** `.workflow` se abre en el grafo del plugin. Tiene barra, inspector derecho, deshacer, rehacer y encuadrar.
- **Canvas nativo:** `.canvas` se abre en la vista de Obsidian. Las tarjetas del plugin se renderizan como HTML.
- **Paleta:** clic derecho en una zona vacía → **Añadir nodo de workflow**. Primero se elige la familia; en Llamada, después el destino.
- **Inspector:** edita el nodo seleccionado. En Llamada incluye **Destino de la llamada**; el cambio reescribe el `type` y conserva `id`, etiqueta y posición.
- **Guardado:** cada cambio se escribe en el archivo. En la vista integrada entra en deshacer y rehacer.

![[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Imagenes/Paleta e inspector.svg]]

El recorrido de una alta y de un cambio de destino: primero la familia («Elige una familia de nodos») y, en Llamada, después el destino; en el inspector, **Destino de la llamada** reescribe el `type` conservando `id`, etiqueta y posición.

## Ejecución

1. Un **evento** inicia el workflow: manual, al abrir una página o por un evento personalizado.
2. El motor recorre las aristas y ejecuta cada nodo con el dato de entrada.
3. Las herramientas de Composio son de **lectura** en esta fase. Templater mantiene su permiso propio.
4. Un nodo `call` ejecuta otro workflow por su `id`. Las llamadas encadenan hasta 3 workflows y las circulares se rechazan.
5. Una ejecución admite hasta 50 consultas, contando las de los workflows llamados.
6. La salida se publica con un nodo `return` y un `name`. La work page o un panel la recogen por ese nombre.

> [!warning] Estado y traza
> La traza vive en memoria y se descarta al cerrar Obsidian o cambiar de cuenta. Los valores con nombres sensibles se muestran ocultos. El grafo no guarda el resultado de la última ejecución.

## Puertos

- Cada nodo tiene una **entrada** de ejecución, salvo el evento.
- La salida es **genérica** en Llamada: el tipo real se conoce después de ejecutar.
- Un `if` tiene dos salidas, **Sí** y **No**.
- Las listas usan un puerto aparte. Una conexión de lista no es una conexión de ejecución.
- El vínculo numérico conecta un parámetro del evento con el valor de una condición.

![[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Imagenes/Puertos.svg]]

Una condición (`if`) es el caso con más puertos: una entrada de ejecución y dos salidas, **Sí** y **No**. El puerto de lista va aparte y no cuenta como conexión de ejecución.

## Work pages y paneles

- **Work page** (`.workpage`): página del workspace que ejecuta el workflow y muestra una salida. Puede tener un botón o ejecutarse al abrirse si el evento es `page-open`. Ver [[Documentación/Desarrollo/Arquitectura/Workspaces/Workpages/Workpages|Workpages]].
- **Panel** (`type: view`): bloque de una nota que ejecuta un workflow y muestra una salida. Acepta `workflow`, `event`, `output`, `with` y `publish`.
- **Base** (`.base`): proyección tabular opcional de una salida. Solo publica la ejecución que usa los valores predeterminados, salvo `publish: true`.

## Cómo queremos que sea

> [!tip] Reglas de diseño
> - El grafo es la **fuente de verdad**. La vista visual y el YAML de la tarjeta representan lo mismo; no hay estado oculto.
> - El **id** es el contrato de las conexiones. Cambiar el destino de una llamada no lo toca.
> - El puerto de salida de Llamada es **genérico** hasta que haya tipos de puerto (P105).
> - Los workflows empiezan con **lectura**. La escritura queda para P118.
> - La ejecución no modifica el archivo del workflow. Los resultados viven en memoria; la Base es la única proyección persistente.

## Código

- `src/modules/workspaces/workflows/document/format.ts`: formato y versión.
- `src/modules/workspaces/workflows/document/graph.ts`: lectura de tarjetas y aristas.
- `src/modules/workspaces/workflows/engine/`: ejecución.
- `src/modules/workspaces/workflows/editor/`: vista integrada y escena.
- `src/modules/workspaces/workflows/canvas/`: Canvas nativo.
- `src/modules/workspaces/workflows/ui/`: paleta, tarjetas e inspector.

## Enlaces

- [[Documentación/Desarrollo/Arquitectura/Workspaces/Workspaces|Workspaces]].
- [[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Familias de nodos|Familias de nodos]].
- [[Documentación/Desarrollo/Arquitectura/Workspaces/Workpages/Workpages|Workpages]].
- [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]].
