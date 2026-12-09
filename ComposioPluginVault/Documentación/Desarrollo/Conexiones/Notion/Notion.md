---
tags:
  - composio
  - herramientas
  - notion
---

# Notion

> [!summary] Páginas, bloques, bases de datos, vistas y archivos del workspace
> Cada ficha es un ejemplo con una tool real de Notion. La implementación de los bloques vive en [[Documentación/Desarrollo/Marcos/Marcos|Bloques]].

## Catálogo

- [[Documentación/Desarrollo/Conexiones/Notion/Catálogo.base|Catálogo de tools]] — las 62 tools de Notion, con tipo, familia y estado.
- **29 de lectura y 33 de escritura**, repartidas en 9 familias.

| Familia | Tools |
| --- | ---: |
| Bloques | 15 |
| Vistas | 8 |
| Comentarios | 4 |
| Archivos | 5 |
| Bases de datos | 14 |
| Usuarios | 4 |
| Complementos | 2 |
| Búsqueda | 1 |
| Páginas | 9 |

### Estado

**61 de las 62 están verificadas** contra el workspace «Proyectos de Programacion» el 7 de diciembre de 2026: las 29 de lectura y 32 de las 33 de escritura, con la respuesta real en cada ficha.

Las escrituras se probaron en una página y una base temporales, con comentarios, bloques, vistas y filas creadas para la prueba; al terminar se archivaron la página, la base, la copia duplicada y la vista. No se tocó contenido real.

Queda **1 en parcial**: `NOTION_COMPLETE_FILE_UPLOAD`. La cuenta está en plan gratuito y Notion rechaza las subidas multiparte; `complete` solo aplica a ese modo. Las de una parte (`CREATE_FILE_UPLOAD`, `SEND_FILE_UPLOAD`, `RETRIEVE_FILE_UPLOAD`, `LIST_FILE_UPLOADS`) sí responden.

## Criterio de bloques

- `form` es el bloque de todas las fichas: los campos salen de las propiedades simples del esquema; los argumentos estructurados (`children`, `filter`, `sorts`) se indican en las limitaciones.
- `value`, `actions` y `button` son compatibles en todas; `list` y `table` solo en las que devuelven colecciones (listados, consultas y búsquedas).
- `chart` y `timeline` quedan fuera: Notion devuelve documentos y páginas, no series.
