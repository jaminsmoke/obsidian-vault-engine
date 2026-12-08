---
tags:
  - composio
  - google-meet-tool
slug: "GOOGLEMEET_LIST_CONFERENCE_RECORDS"
toolkit: "googlemeet"
nombre: "List conference records"
familia: "Conferencias"
tipo: "lectura"
bloque_recomendado:
  - form
bloque_compatible:
  - value
  - actions
  - button
  - table
bloque_incompatible:
  - chart
  - timeline
estado: "completado"
verificado: true
aliases:
  - "List conference records"
---

# List conference records

Tool `GOOGLEMEET_LIST_CONFERENCE_RECORDS` · lectura · Conferencias.

Parte de [[Google Meet]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada con un espacio de prueba el 7 de diciembre de 2026.

> [!note] Respuesta verificada
> {}

## Formulario

```composio
type: form
tool: GOOGLEMEET_LIST_CONFERENCE_RECORDS
label: "List conference records"
description: "Tool to list conference records."
submit: Ejecutar
result: notice
fields:
  - key: argumentos
    label: "Argumentos JSON"
    type: textarea
```

## Ejemplo

```composio
type: button
tool: GOOGLEMEET_LIST_CONFERENCE_RECORDS
label: "Ejecutar"
args:
  pageSize: 10
```
