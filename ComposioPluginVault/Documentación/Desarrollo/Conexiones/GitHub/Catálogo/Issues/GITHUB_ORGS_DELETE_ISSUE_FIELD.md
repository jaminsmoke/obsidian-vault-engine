---
tags:
  - composio
  - github-tool
slug: "GITHUB_ORGS_DELETE_ISSUE_FIELD"
nombre: "Borrar issue field de la organización"
familia: "Issues"
tipo: "escritura"
bloque_recomendado:
  - form
bloque_compatible:
  - form
  - actions
  - button
  - value
bloque_incompatible:
  - fields
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Borrar issue field de la organización"
---
# Borrar issue field de la organización

Tool `GITHUB_ORGS_DELETE_ISSUE_FIELD` · escritura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ORGS_DELETE_ISSUE_FIELD`
- **Familia**: Issues
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Necesita administración de la organización y el `issue_field_id` real.

Elimina un campo personalizado de issues de la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ORGS_DELETE_ISSUE_FIELD
label: "Borrar issue field de la organización"
description: "Elimina un campo personalizado de issues de la organización."
submit: Ejecutar
result: notice
fields:
  - key: issue_field_id
    label: "Id del campo"
    required: true
    placeholder: "IF_kwDO..."
args:
  org: "SiberIA-Solutions"
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> Borra el campo y los valores que los issues guardaban en él.
