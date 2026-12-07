---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_TOKEN_ORG_ACCESS"
nombre: "Revoke Token Organization Access"
familia: "Organizaciones"
tipo: "escritura"
bloque_recomendado:
  - form
bloque_compatible:
  - value
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Revoke Token Organization Access"
---

# Revoke Token Organization Access

Tool `GITHUB_UPDATE_TOKEN_ORG_ACCESS` · escritura · Organizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_TOKEN_ORG_ACCESS`
- **Familia**: Organizaciones
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: Requiere permisos de administración de la organización. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_UPDATE_TOKEN_ORG_ACCESS
label: "Revoke Token Organization Access"
submit: Ejecutar
description: "Formulario de escritura para Revoke Token Organization Access. Revisa los argumentos y confirma."
result: notice
fields:
  - key: "org"
    label: "Organización"
    required: true
  - key: "action"
    label: "Acción"
    type: select
    options:
      - "revoke"
  - key: "pat_id"
    label: "ID del token"
    type: number
    required: true
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura**, permisos de administración de la organización y confirmación antes de llamar a la tool. No se ejecutó durante la documentación.
