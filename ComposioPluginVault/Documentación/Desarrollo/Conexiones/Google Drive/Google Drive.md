---
tags:
  - composio
  - herramientas
  - googledrive
---

# Google Drive

> [!summary] Archivos, carpetas, permisos, comentarios, revisiones, cambios y unidades compartidas
> Cada ficha es un ejemplo con una tool real de Google Drive. La implementación de los bloques vive en [[Documentación/Desarrollo/Marcos/Marcos|Bloques]].

## Catálogo

- [[Documentación/Desarrollo/Conexiones/Google Drive/Catálogo.base|Catálogo de tools]] — las 105 tools de Google Drive, con tipo, familia y estado.
- **47 de lectura y 58 de escritura**, repartidas en 12 familias.

| Familia | Tools |
| --- | ---: |
| Archivos | 25 |
| Otros | 13 |
| Unidades compartidas | 12 |
| Carpetas | 10 |
| Permisos | 10 |
| Comentarios | 9 |
| Hojas de cálculo | 8 |
| Propiedades | 6 |
| Revisiones | 5 |
| Cambios | 4 |
| Apps | 2 |
| Exportación | 1 |

### Estado

**86 de las 105 están verificadas** con una carpeta y archivos propios de texto, Doc, Hoja y Slides el 7 de diciembre de 2026; todo se envió a la papelera al terminar y no queda ningún archivo de prueba visible.

Quedan **19 en parcial** por límites de la cuenta o de la API:

| Tool | Motivo |
| --- | --- |
| `GOOGLEDRIVE_CREATE_DRIVE` | La cuenta es personal y Google no permite crear unidades compartidas (403). |
| `GOOGLEDRIVE_CREATE_TEAM_DRIVE` | Igual que `CREATE_DRIVE`: sin Workspace no se pueden crear unidades de equipo (403). |
| `GOOGLEDRIVE_DELETE_DRIVE` | Requiere una unidad compartida; no hay ninguna. |
| `GOOGLEDRIVE_DELETE_TEAM_DRIVE` | Requiere una unidad de equipo; no hay ninguna. |
| `GOOGLEDRIVE_EMPTY_TRASH` | Vaciaría la papelera real de la cuenta; no se ejecuta en una verificación. |
| `GOOGLEDRIVE_GET_CHANGE` | `LIST_CHANGES` no devuelve `changeId`, solo el archivo y el tipo de cambio. |
| `GOOGLEDRIVE_GET_DRIVE` | Requiere una unidad compartida existente y la cuenta no tiene ninguna. |
| `GOOGLEDRIVE_GET_FORM` | Drive no permite crear formularios por subida y la cuenta no tenía uno de prueba. |
| `GOOGLEDRIVE_GET_TEAM_DRIVE` | Sin unidades de equipo en la cuenta no hay id que consultar. |
| `GOOGLEDRIVE_HIDE_DRIVE` | Requiere una unidad compartida; no hay ninguna. |
| `GOOGLEDRIVE_LIST_FORM_RESPONSES` | Sin formulario de prueba no hay respuestas que listar. |
| `GOOGLEDRIVE_LIST_LABEL_DEFINITIONS` | La cuenta no tiene el scope `drive.labels.readonly`; Google devuelve permiso denegado. |
| `GOOGLEDRIVE_MODIFY_FILE_LABELS` | La cuenta no tiene etiquetas de Drive definidas que asignar. |
| `GOOGLEDRIVE_RESUMABLE_UPLOAD` | Igual que `UPLOAD_FILE`: sin `s3key` no hay fichero que subir. |
| `GOOGLEDRIVE_UNHIDE_DRIVE` | Requiere una unidad compartida; no hay ninguna. |
| `GOOGLEDRIVE_UPDATE_DRIVE` | Requiere una unidad compartida propia; no hay ninguna. |
| `GOOGLEDRIVE_UPDATE_TEAM_DRIVE` | Requiere una unidad de equipo; no hay ninguna. |
| `GOOGLEDRIVE_UPLOAD_FILE` | `file_to_upload` exige un `s3key` de otra tool; Drive solo devuelve una URL firmada. |
| `GOOGLEDRIVE_UPLOAD_UPDATE_FILE` | Igual que `UPLOAD_FILE`: necesita un `s3key` previo. |

## Criterio de bloques

- `form` es el bloque de todas las fichas; los objetos de archivo, padres y permisos se pasan por `actions`.
- `value`, `actions` y `button` son compatibles en todas; `list` y `table` solo en las que devuelven colecciones.
- `chart` y `timeline` quedan fuera: Drive devuelve archivos y metadatos.
