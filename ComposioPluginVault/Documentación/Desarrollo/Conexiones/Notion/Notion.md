---
tags:
  - composio
  - herramientas
  - notion
---

# Notion

> [!summary] Páginas, bloques, bases de datos, vistas y archivos del workspace
> Cada ficha es un ejemplo con una tool real de Notion. La implementación de los bloques vive en [[Bloques]].

## Catálogo

- [[Catálogo.base|Catálogo de tools]] — las 62 tools de Notion, con tipo, familia y estado.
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

Las 62 fichas están **creadas y en parcial**: salen del esquema de Composio y de la conexión activa, pero todavía no se han ejecutado contra el workspace. Las lecturas se verificarán primero; las escrituras solo se probarán en una página de prueba propia.

## Criterio de bloques

- `form` es el bloque de todas las fichas: los campos salen de las propiedades simples del esquema; los argumentos estructurados (`children`, `filter`, `sorts`) se indican en las limitaciones.
- `value`, `actions` y `button` son compatibles en todas; `list` y `table` solo en las que devuelven colecciones (listados, consultas y búsquedas).
- `chart` y `timeline` quedan fuera: Notion devuelve documentos y páginas, no series.
