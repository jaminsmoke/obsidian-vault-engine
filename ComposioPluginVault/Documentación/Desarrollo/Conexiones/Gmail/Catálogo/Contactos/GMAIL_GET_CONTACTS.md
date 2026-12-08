---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_GET_CONTACTS"
toolkit: "gmail"
nombre: "Get contacts"
familia: "Contactos"
tipo: "lectura"
bloque_recomendado:
  - form
bloque_compatible:
  - value
  - actions
  - button
  - list
  - table
bloque_incompatible:
  - chart
  - timeline
estado: "completado"
verificado: true
aliases:
  - "Get contacts"
---

# Get contacts

Tool `GMAIL_GET_CONTACTS` · lectura · Contactos.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Mezcla contactos regulares y «otros contactos»; `contactSource` los distingue.

> [!note] Respuesta verificada
> Devuelve 8 contactos (`totalPeople: 8`), todos en `connections` con `contactSource: "OTHER_CONTACT"`.

## Formulario

```composio
type: form
tool: GMAIL_GET_CONTACTS
label: "Get contacts"
description: "Lists saved Google contacts with selectable fields and pagination, optionally including Other Contacts."
submit: Ejecutar
result: notice
fields:
  - key: page_token
    label: "Page token"
    default: ""
  - key: person_fields
    label: "Person fields"
    default: "emailAddresses,names,birthdays,genders"
```
