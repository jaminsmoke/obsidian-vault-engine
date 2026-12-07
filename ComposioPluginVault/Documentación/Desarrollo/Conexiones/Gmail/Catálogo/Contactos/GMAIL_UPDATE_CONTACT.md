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

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: escritura, pero la conexión no tiene el permiso necesario
- **Limitaciones**: 400: exige una fuente `CONTACT` y la cuenta no tiene contactos guardados (0 regulares), solo «otros contactos».

> [!warning] Bloqueo de permisos
> 400: exige una fuente `CONTACT` y la cuenta no tiene contactos guardados (0 regulares), solo «otros contactos».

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
