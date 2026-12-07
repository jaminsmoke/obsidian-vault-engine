---
tags:
  - composio
  - google-docs-tool
slug: "GOOGLEDOCS_CREATE_DOCUMENT2"
toolkit: "googledocs"
nombre: "Create blank document (deprecated)"
familia: "Documentos"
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
estado: "completado"
aliases:
  - "Create blank document (deprecated)"
---

# Create blank document (deprecated)

Tool `GOOGLEDOCS_CREATE_DOCUMENT2` · escritura · Documentos.

Parte de [[Google Docs]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra un documento de prueba el 7 de diciembre de 2026. Los argumentos con arrays u objetos (`requests`, `requests[].insertText`, `fields`) no caben en el formulario: la ficha indica los simples y el resto se pasa por `actions`.

> [!note] Respuesta verificada
> "documentId":"1OFHjmO-PMqRYZtZ-tKHArpvpq_vqTZX-Z7ezG9cpeKM","document_url":"https://docs.google.com/document/d/1OFHjmO-PMqRYZtZ-tKHArpvpq_vqTZX-Z7ezG9

## Formulario

```composio
type: form
tool: GOOGLEDOCS_CREATE_DOCUMENT2
label: "Create blank document (deprecated)"
description: "DEPRECATED: Use GOOGLEDOCS_CREATE_DOCUMENT instead."
submit: Ejecutar
result: notice
fields:
  - key: title
    label: "Title"
    type: text
    required: true
```

## Ejemplo

```composio
type: button
tool: GOOGLEDOCS_CREATE_DOCUMENT2
label: "Ejecutar"
args:
  title: "Documento nuevo"
```
