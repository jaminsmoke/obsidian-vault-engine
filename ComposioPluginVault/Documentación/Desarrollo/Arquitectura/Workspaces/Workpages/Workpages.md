---
tags:
  - composio
  - desarrollo
  - arquitectura
  - workpages
---
# Workpages

> [!summary] En una frase
> Una work page es un archivo `.workpage` dentro de un workspace. Presenta el paquete y ejecuta uno o varios workflows para mostrar una salida nombrada.

## Dos formatos

Un `.workpage` puede ser:

- **JSON tipado:** un documento con `title`, `description`, `header`, `sections` y `workflows`. Es el formato de las páginas creadas por el plugin.
- **Markdown enriquecido:** texto Markdown con bloques `composio` o `composio-workflow`. Se renderiza con Obsidian y las tarjetas de workflow se detectan dentro del contenido.

La extensión es siempre `.workpage`. El formato se detecta por el contenido: si empieza por `{`, es JSON; si no, es Markdown.

## Documento JSON

```json
{
  "composioWorkpageVersion": 1,
  "title": "Repositories List",
  "description": "Lista los repositorios de la cuenta conectada.",
  "header": {
    "subtitle": "Repositorios del workspace"
  },
  "sections": [
    {
      "title": "Qué muestra",
      "body": "La salida nombrada `repositorios` del workflow."
    }
  ],
  "workflows": [
    {
      "workflow": "github.repositories-list",
      "label": "List repositories",
      "output": "repositorios"
    }
  ]
}
```

| Campo | Obligatorio | Regla |
| --- | --- | --- |
| `composioWorkpageVersion` | No | Se escribe como `1` al serializar. |
| `title` | Sí | Título de la página. |
| `description` | No | Texto de introducción. |
| `header.banner` | No | Ruta de una imagen del vault. Sin `..`, sin `://` y sin ruta absoluta. |
| `header.subtitle` | No | Subtítulo bajo el título. |
| `sections` | No | Lista de secciones con `title` y `body`. |
| `workflows` | Sí | Lista de referencias a workflows. Puede estar vacía. |

### Referencia a un workflow

| Campo | Obligatorio | Regla |
| --- | --- | --- |
| `workflow` | Sí | `id` del workflow, el mismo del manifiesto o del nodo `call`. |
| `event` | No | `id` del nodo de evento. `start` se acepta como alias antiguo. |
| `label` | No | Texto del botón o de la tarjeta. |
| `output` | No | Nombre de la salida del nodo `return`. |
| `base` | No | Referencia a una Base válida. |
| `with` | No | Objeto de parámetros de entrada. |
| `publish` | No | `true` para publicar en la Base. |

## Ejecución

- Cada referencia se convierte en una tarjeta `type: view` y usa el mismo render que un panel.
- La tarjeta ejecuta el workflow con **Ejecutar**. Si el evento es `page-open`, la apertura de la work page puede lanzarlo automáticamente.
- La salida se pide por el nombre del nodo `return` (`output`). Un `print` del grafo no sirve para la página.
- Si hay varias referencias, cada una tiene su propia tarjeta y su propia ejecución.
- La traza vive en memoria. La Base es la única proyección persistente.

## Work page, panel y Base

| Pieza | Qué es | Dónde vive |
| --- | --- | --- |
| Work page | Página del workspace que presenta y ejecuta workflows. | `.workpage` dentro del workspace. |
| Panel | Bloque `type: view` dentro de una nota. | Markdown normal. |
| Base | Proyección tabular de una salida. | `.base` dentro del workspace o referencia externa. |

La work page y el panel comparten el render de la tarjeta. La diferencia es el contenedor: página completa frente a bloque de nota.

## Relación con el workspace

- El manifiesto puede declarar `workpage` con el nombre del archivo. Es opcional.
- La work page vive en la misma carpeta que el workflow principal.
- El `workflow` de cada referencia debe ser un `id` registrado. Si no existe, la tarjeta muestra el error.
- La work page no guarda el grafo. El grafo vive en el `.workflow`.

## Cómo queremos que sea

> [!tip] Reglas de diseño
> - La work page es **presentación y ejecución**, no un segundo editor de nodos.
> - El contrato con el workflow es el **nombre de la salida** (`return`). No se acopla a la forma interna del grafo.
> - Sin JS/TS en la página. Los datos y las referencias son declarativos.
> - Una página puede tener varias tarjetas, pero cada una declara su workflow y su salida.
> - La Base es opcional. Sin ella, la página muestra el resultado en la tarjeta.

## Código

- `src/modules/workspaces/workpages/format.ts`: formatos, parseo, serialización y referencia a panel.
- `src/modules/workspaces/workpages/view.ts`: vista de la página, banner, secciones y tarjetas.
- `src/modules/workspaces/workpages/open-context.ts`: contexto de apertura para `page-open`.
- `src/modules/workspaces/workflows/ui/card/card.ts`: render de la tarjeta `type: view`.

## Enlaces

- [[Documentación/Desarrollo/Arquitectura/Workspaces/Workspaces|Workspaces]].
- [[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Workflows|Workflows]].
- [[Documentación/Desarrollo/Arquitectura/Arquitectura|Arquitectura]].
- `docs/workflows.md`: guía pública.
