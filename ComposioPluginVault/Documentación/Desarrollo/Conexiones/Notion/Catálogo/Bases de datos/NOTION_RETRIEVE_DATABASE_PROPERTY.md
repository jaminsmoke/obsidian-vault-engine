---
tags:
  - composio
  - notion-tool
slug: "NOTION_RETRIEVE_DATABASE_PROPERTY"
toolkit: "notion"
nombre: "Retrieve Database Property"
familia: "Bases de datos"
tipo: "lectura"
bloque_recomendado:
  - form
bloque_compatible:
  - value
  - actions
  - button
bloque_incompatible:
  - chart
  - timeline
estado: "completado"
verificado: true
aliases:
  - "Retrieve Database Property"
---

# Retrieve Database Property

Tool `NOTION_RETRIEVE_DATABASE_PROPERTY` · lectura · Bases de datos.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra el workspace «Proyectos de Programacion» el 7 de diciembre de 2026.

> [!note] Respuesta verificada
> "description":null,"id":"title","name":"Nombre","title":{},"type":"title"

## Formulario

```composio
type: form
tool: NOTION_RETRIEVE_DATABASE_PROPERTY
label: "Retrieve Database Property"
description: "Tool to retrieve a specific property object of a Notion database. Use when you need to get details about a single database column/property."
submit: Ejecutar
result: notice
fields:
  - key: database_id
    label: "Database Id"
    required: true
    placeholder: "a1b2c3d4-e5f6-7890-1234-abcdef123456"
  - key: property_id
    label: "Property Id"
    required: true
    placeholder: "title"
```
