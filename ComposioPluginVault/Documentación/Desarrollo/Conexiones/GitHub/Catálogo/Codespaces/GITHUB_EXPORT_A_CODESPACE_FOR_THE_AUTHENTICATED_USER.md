---
tags:
  - composio
  - github-tool
slug: "GITHUB_EXPORT_A_CODESPACE_FOR_THE_AUTHENTICATED_USER"
nombre: "Exportar un codespace"
familia: "Codespaces"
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
  - "Exportar un codespace"
---

# Exportar un codespace

Tool `GITHUB_EXPORT_A_CODESPACE_FOR_THE_AUTHENTICATED_USER` · escritura · Codespaces.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_EXPORT_A_CODESPACE_FOR_THE_AUTHENTICATED_USER`
- **Familia**: Codespaces
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: La cuenta no tiene Codespaces, así que no hay un codespace real sobre el que probar; la exportación **para** el codespace si está activo y devuelve un enlace de descarga temporal.

Genera un archivo con el contenido de un codespace.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_EXPORT_A_CODESPACE_FOR_THE_AUTHENTICATED_USER
label: Exportar un codespace
description: Genera un archivo con el contenido de un codespace.
submit: Exportar
result: notice
fields:
  - key: codespace_name
    label: "Nombre del codespace"
    required: true
    default: "ideal-waddle-abc123"
```

> [!warning] Escritura
> Para el codespace y crea una descarga con tu código; el enlace caduca. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
