---
tags:
  - composio
  - github-tool
slug: "GITHUB_SECRET_SCANNING_BULK_CREATE_ORG_CUSTOM_PATTERNS"
nombre: "Crear patrones personalizados de la organización"
familia: "Seguridad"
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
  - "Crear patrones personalizados de la organización"
---
# Crear patrones personalizados de la organización

Tool `GITHUB_SECRET_SCANNING_BULK_CREATE_ORG_CUSTOM_PATTERNS` · escritura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_SECRET_SCANNING_BULK_CREATE_ORG_CUSTOM_PATTERNS`
- **Familia**: Seguridad
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. `patterns` es una lista de objetos y va en `args`. Requiere administración y GHAS.

Crea en bloque patrones personalizados de secret scanning para la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_SECRET_SCANNING_BULK_CREATE_ORG_CUSTOM_PATTERNS
label: "Crear patrones personalizados de la organización"
description: "Crea en bloque patrones personalizados de secret scanning para la organización."
submit: Ejecutar
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: SiberIA-Solutions
args:
  patterns:
    - {"name":"Token interno","pattern":"int_[a-z0-9]{32}","start_delimiter":"","end_delimiter":""}
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
