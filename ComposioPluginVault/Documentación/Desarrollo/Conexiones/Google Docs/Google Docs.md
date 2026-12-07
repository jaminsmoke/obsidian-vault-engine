---
tags:
  - composio
  - herramientas
  - googledocs
---

# Google Docs

> [!summary] Documentos, texto, tablas, imágenes, encabezados, pestañas y archivos de Drive
> Cada ficha es un ejemplo con una tool real de Google Docs. La implementación de los bloques vive en [[Bloques]].

## Catálogo

- [[Catálogo.base|Catálogo de tools]] — las 48 tools de Google Docs, con tipo, familia y estado.
- **9 de lectura y 39 de escritura**, repartidas en 10 familias.

| Familia | Tools |
| --- | ---: |
| Tablas | 10 |
| Documentos | 9 |
| Texto | 7 |
| Encabezados y pies | 5 |
| Drive | 4 |
| Estilo | 4 |
| Pestañas | 3 |
| Hojas de cálculo | 2 |
| Imágenes | 2 |
| Rangos | 2 |

### Estado

Las 48 fichas están **creadas y en parcial**: salen del esquema de Composio y de la conexión activa, pero todavía no se han ejecutado contra el documento. Se verificarán empezando por las lecturas y luego las escrituras, en un documento de prueba propio que se borrará al terminar.

## Criterio de bloques

- `form` es el bloque de todas las fichas: los campos salen de las propiedades simples del esquema; los argumentos estructurados (`requests`, `fields`) se indican en las limitaciones.
- `value`, `actions` y `button` son compatibles en todas; `list` y `table` solo en las que devuelven colecciones (búsquedas, permisos, gráficos y valores de hoja).
- `chart` y `timeline` quedan fuera: Docs devuelve documentos, no series temporales.
