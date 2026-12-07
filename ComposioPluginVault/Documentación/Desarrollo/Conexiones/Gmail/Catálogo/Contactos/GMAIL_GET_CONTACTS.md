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
bloque_incompatible:
  - chart
  - timeline
estado: "parcial"
aliases:
  - "Get contacts"
---

# Get contacts

Tool `GMAIL_GET_CONTACTS` · lectura · Contactos.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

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
