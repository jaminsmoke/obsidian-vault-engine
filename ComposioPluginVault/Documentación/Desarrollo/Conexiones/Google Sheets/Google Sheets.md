---
tags:
  - composio
  - herramientas
  - googlesheets
---

# Google Sheets

> [!summary] Libro, hojas, valores, dimensiones, formato, gráficos y datos de una hoja de cálculo
> Cada ficha es un ejemplo con una tool real de Google Sheets. La implementación de los bloques vive en [[Documentación/Desarrollo/Marcos/Marcos|Bloques]].

## Catálogo

- [[Documentación/Desarrollo/Conexiones/Google Sheets/Catálogo.base|Catálogo de tools]] — las 58 tools de Google Sheets, con tipo, familia y estado.
- **22 de lectura y 36 de escritura**, repartidas en 7 familias.

| Familia | Tools |
| --- | ---: |
| Hojas | 14 |
| Valores | 12 |
| Formato | 8 |
| Datos | 7 |
| Dimensiones | 7 |
| Drive | 5 |
| Gráficos | 5 |

### Estado

**57 de las 58 están verificadas** contra una hoja de prueba con datos el 7 de diciembre de 2026: las 22 de lectura y 35 de las 36 de escritura, con la respuesta real y un ejemplo ejecutable en cada ficha.

Todo se probó en una hoja temporal con celdas, una segunda hoja, un gráfico, un libro desde JSON, una carpeta y una copia; al terminar se enviaron a la papelera y no se tocó nada real.

Queda **1 en parcial**: `GOOGLESHEETS_EXPORT_SHEET_AS_PDF`. Google redirige la exportación en vez de devolver el archivo con el consentimiento gestionado, así que no se puede comprobar desde aquí.

### Familias

### Hojas

- [[GOOGLESHEETS_ADD_SHEET]]
- [[GOOGLESHEETS_BATCH_UPDATE]]
- [[GOOGLESHEETS_CREATE_GOOGLE_SHEET1]]
- [[GOOGLESHEETS_DELETE_SHEET]]
- [[GOOGLESHEETS_FIND_WORKSHEET_BY_TITLE]]
- [[GOOGLESHEETS_GET_SHEET_NAMES]]
- [[GOOGLESHEETS_GET_SPREADSHEET_BY_DATA_FILTER]]
- [[GOOGLESHEETS_GET_SPREADSHEET_INFO]]
- [[GOOGLESHEETS_MOVE_SPREADSHEET_TO_FOLDER]]
- [[GOOGLESHEETS_SEARCH_DEVELOPER_METADATA]]
- [[GOOGLESHEETS_SHEET_FROM_JSON]]
- [[GOOGLESHEETS_SPREADSHEETS_SHEETS_COPY_TO]]
- [[GOOGLESHEETS_UPDATE_SHEET_PROPERTIES]]
- [[GOOGLESHEETS_UPDATE_SPREADSHEET_PROPERTIES]]

### Valores

- [[GOOGLESHEETS_BATCH_CLEAR_VALUES_BY_DATA_FILTER]]
- [[GOOGLESHEETS_BATCH_GET]]
- [[GOOGLESHEETS_BATCH_UPDATE_VALUES_BY_DATA_FILTER]]
- [[GOOGLESHEETS_CLEAR_VALUES]]
- [[GOOGLESHEETS_FIND_REPLACE]]
- [[GOOGLESHEETS_GET_BATCH_VALUES]]
- [[GOOGLESHEETS_SPREADSHEETS_VALUES_APPEND]]
- [[GOOGLESHEETS_SPREADSHEETS_VALUES_BATCH_CLEAR]]
- [[GOOGLESHEETS_SPREADSHEETS_VALUES_BATCH_GET_BY_DATA_FILTER]]
- [[GOOGLESHEETS_UPDATE_VALUES_BATCH]]
- [[GOOGLESHEETS_VALUES_GET]]
- [[GOOGLESHEETS_VALUES_UPDATE]]

### Formato

- [[GOOGLESHEETS_CLEAR_BASIC_FILTER]]
- [[GOOGLESHEETS_FORMAT_CELL]]
- [[GOOGLESHEETS_GET_CONDITIONAL_FORMAT_RULES]]
- [[GOOGLESHEETS_GET_DATA_VALIDATION_RULES]]
- [[GOOGLESHEETS_MUTATE_CONDITIONAL_FORMAT_RULES]]
- [[GOOGLESHEETS_SET_BASIC_FILTER]]
- [[GOOGLESHEETS_SET_DATA_VALIDATION_RULE]]
- [[GOOGLESHEETS_SORT_RANGE]]

### Datos

- [[GOOGLESHEETS_AGGREGATE_COLUMN_DATA]]
- [[GOOGLESHEETS_EXECUTE_SQL]]
- [[GOOGLESHEETS_GET_TABLE_SCHEMA]]
- [[GOOGLESHEETS_LIST_TABLES]]
- [[GOOGLESHEETS_LOOKUP_SPREADSHEET_ROW]]
- [[GOOGLESHEETS_QUERY_TABLE]]
- [[GOOGLESHEETS_UPSERT_ROWS]]

### Dimensiones

- [[GOOGLESHEETS_APPEND_DIMENSION]]
- [[GOOGLESHEETS_AUTO_RESIZE_DIMENSIONS]]
- [[GOOGLESHEETS_CREATE_SPREADSHEET_COLUMN]]
- [[GOOGLESHEETS_CREATE_SPREADSHEET_ROW]]
- [[GOOGLESHEETS_DELETE_DIMENSION]]
- [[GOOGLESHEETS_INSERT_DIMENSION]]
- [[GOOGLESHEETS_UPDATE_DIMENSION_PROPERTIES]]

### Drive

- [[GOOGLESHEETS_EXPORT_DRIVE_FILE]]
- [[GOOGLESHEETS_EXPORT_SHEET_AS_PDF]]
- [[GOOGLESHEETS_GET_DRIVE_FILE_METADATA]]
- [[GOOGLESHEETS_LIST_DRIVE_CHANGES]]
- [[GOOGLESHEETS_SEARCH_SPREADSHEETS]]

### Gráficos

- [[GOOGLESHEETS_CREATE_CHART]]
- [[GOOGLESHEETS_DELETE_CHART]]
- [[GOOGLESHEETS_LIST_CHARTS]]
- [[GOOGLESHEETS_MOVE_CHART]]
- [[GOOGLESHEETS_UPDATE_CHART]]

## Criterio de bloques

- `form` es el bloque de todas las fichas: los campos salen de las propiedades simples del esquema; los argumentos estructurados (`values`, `requests`, `dataFilters`) se indican en las limitaciones.
- `value`, `actions` y `button` son compatibles en todas; `list` y `table` solo en las que devuelven colecciones.
- `chart` y `timeline` quedan fuera: Sheets devuelve celdas y rangos, no series temporales listas para graficar.
