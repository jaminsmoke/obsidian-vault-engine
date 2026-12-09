---
tags:
  - composio
  - herramientas
  - googledocs
---

# Google Docs

> [!summary] Documentos, texto, tablas, imágenes, encabezados, pestañas y archivos de Drive
> Cada ficha es un ejemplo con una tool real de Google Docs. La implementación de los bloques vive en [[Documentación/Desarrollo/Marcos/Marcos|Bloques]].

## Catálogo

- [[Documentación/Desarrollo/Conexiones/Google Docs/Catálogo.base|Catálogo de tools]] — las 48 tools de Google Docs, con tipo, familia y estado.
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

Las **48 tools están verificadas** contra un documento de prueba el 7 de diciembre de 2026: las 9 de lectura y las 39 de escritura, con la respuesta real en cada ficha.

Todo se probó en un documento y una hoja temporales, más un archivo subido y una copia; al terminar se enviaron a la papelera los 7 archivos creados y no se tocó nada real.

### Familias

### Tablas

- [[GOOGLEDOCS_CREATE_AND_POPULATE_TABLE]]
- [[GOOGLEDOCS_DELETE_TABLE_COLUMN]]
- [[GOOGLEDOCS_DELETE_TABLE_ROW]]
- [[GOOGLEDOCS_INSERT_IMAGE_IN_TABLE_CELL]]
- [[GOOGLEDOCS_INSERT_TABLE_ACTION]]
- [[GOOGLEDOCS_INSERT_TABLE_COLUMN]]
- [[GOOGLEDOCS_INSERT_TABLE_ROW]]
- [[GOOGLEDOCS_INSERT_TEXT_IN_TABLE_CELL]]
- [[GOOGLEDOCS_UNMERGE_TABLE_CELLS]]
- [[GOOGLEDOCS_UPDATE_TABLE_ROW_STYLE]]

### Documentos

- [[GOOGLEDOCS_COPY_DOCUMENT]]
- [[GOOGLEDOCS_CREATE_DOCUMENT]]
- [[GOOGLEDOCS_CREATE_DOCUMENT2]]
- [[GOOGLEDOCS_CREATE_DOCUMENT_MARKDOWN]]
- [[GOOGLEDOCS_EXPORT_DOCUMENT_AS_PDF]]
- [[GOOGLEDOCS_GET_DOCUMENT_BY_ID]]
- [[GOOGLEDOCS_GET_DOCUMENT_END_INDEX]]
- [[GOOGLEDOCS_GET_DOCUMENT_PLAINTEXT]]
- [[GOOGLEDOCS_SEARCH_DOCUMENTS]]

### Texto

- [[GOOGLEDOCS_DELETE_CONTENT_RANGE]]
- [[GOOGLEDOCS_INSERT_TEXT_ACTION]]
- [[GOOGLEDOCS_REPLACE_ALL_TEXT]]
- [[GOOGLEDOCS_UPDATE_DOCUMENT_BATCH]]
- [[GOOGLEDOCS_UPDATE_DOCUMENT_MARKDOWN]]
- [[GOOGLEDOCS_UPDATE_DOCUMENT_SECTION_MARKDOWN]]
- [[GOOGLEDOCS_UPDATE_EXISTING_DOCUMENT]]

### Encabezados y pies

- [[GOOGLEDOCS_CREATE_FOOTER]]
- [[GOOGLEDOCS_CREATE_FOOTNOTE]]
- [[GOOGLEDOCS_CREATE_HEADER]]
- [[GOOGLEDOCS_DELETE_FOOTER]]
- [[GOOGLEDOCS_DELETE_HEADER]]

### Drive

- [[GOOGLEDOCS_CREATE_DRIVE_FILE]]
- [[GOOGLEDOCS_GET_DOCS_DRIVE_FILE_METADATA]]
- [[GOOGLEDOCS_LIST_DRIVE_ITEM_PERMISSIONS]]
- [[GOOGLEDOCS_UPLOAD_DRIVE_FILE]]

### Estilo

- [[GOOGLEDOCS_CREATE_PARAGRAPH_BULLETS]]
- [[GOOGLEDOCS_DELETE_PARAGRAPH_BULLETS]]
- [[GOOGLEDOCS_INSERT_PAGE_BREAK]]
- [[GOOGLEDOCS_UPDATE_DOCUMENT_STYLE]]

### Pestañas

- [[GOOGLEDOCS_CREATE_TAB]]
- [[GOOGLEDOCS_DELETE_TAB]]
- [[GOOGLEDOCS_UPDATE_TAB_PROPERTIES]]

### Hojas de cálculo

- [[GOOGLEDOCS_GET_DOCS_SPREADSHEET_VALUES]]
- [[GOOGLEDOCS_LIST_SPREADSHEET_CHARTS]]

### Imágenes

- [[GOOGLEDOCS_INSERT_INLINE_IMAGE]]
- [[GOOGLEDOCS_REPLACE_IMAGE]]

### Rangos

- [[GOOGLEDOCS_CREATE_NAMED_RANGE]]
- [[GOOGLEDOCS_DELETE_NAMED_RANGE]]

## Criterio de bloques

- `form` es el bloque de todas las fichas: los campos salen de las propiedades simples del esquema; los argumentos estructurados (`requests`, `fields`) se indican en las limitaciones.
- `value`, `actions` y `button` son compatibles en todas; `list` y `table` solo en las que devuelven colecciones (búsquedas, permisos, gráficos y valores de hoja).
- `chart` y `timeline` quedan fuera: Docs devuelve documentos, no series temporales.
