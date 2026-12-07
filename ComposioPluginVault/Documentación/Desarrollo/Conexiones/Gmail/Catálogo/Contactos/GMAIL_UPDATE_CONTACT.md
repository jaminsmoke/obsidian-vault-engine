---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_UPDATE_CONTACT"
toolkit: "gmail"
nombre: "Update Google Contact"
familia: "Contactos"
tipo: "escritura"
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
  - "Update Google Contact"
---

# Update Google Contact

Tool `GMAIL_UPDATE_CONTACT` · escritura · Contactos.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

## Formulario

```composio
type: form
tool: GMAIL_UPDATE_CONTACT
label: "Update Google Contact"
description: "Replace selected fields on an existing saved Google contact."
submit: Ejecutar
result: notice
fields:
  - key: resource_name
    label: "Recurso del contacto"
    required: true
  - key: update_person_fields
    label: "Campos a actualizar"
    required: true
  - key: person
    label: "Contacto"
    required: true
```
