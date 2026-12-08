---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_GET_PEOPLE"
toolkit: "gmail"
nombre: "Get People"
familia: "Contactos"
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
  - "Get People"
---

# Get People

Tool `GMAIL_GET_PEOPLE` · lectura · Contactos.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: `sources` filtra el origen; sin él devuelve el perfil de la cuenta.

> [!note] Respuesta verificada
> Devuelve `people_data` con el perfil de la cuenta: `jamin smoke` y `usuario-02@example.com`.

## Formulario

```composio
type: form
tool: GMAIL_GET_PEOPLE
label: "Get People"
description: "Retrieves a person's details by resource name or lists the authenticated user's Other Contacts, using a field mask to select the information returned."
submit: Ejecutar
result: notice
fields:
  - key: sources
    label: "Sources"
  - key: page_size
    label: "Page size"
    type: number
    default: "10"
```
