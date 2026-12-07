---
tags:
  - composio
  - github-tool
slug: "GITHUB_SECRET_SCANNING_BULK_DELETE_ORG_CUSTOM_PATTERNS"
nombre: "Borrar patrones personalizados de la organización"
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
  - "Borrar patrones personalizados de la organización"
---
# Borrar patrones personalizados de la organización

Tool `GITHUB_SECRET_SCANNING_BULK_DELETE_ORG_CUSTOM_PATTERNS` · escritura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_SECRET_SCANNING_BULK_DELETE_ORG_CUSTOM_PATTERNS`
- **Familia**: Seguridad
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. `patterns` va en `args`; `post_delete_action` decide si las alertas se borran o se resuelven.

Elimina en bloque patrones personalizados de la organización y decide qué hacer con sus alertas.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_SECRET_SCANNING_BULK_DELETE_ORG_CUSTOM_PATTERNS
label: "Borrar patrones personalizados de la organización"
description: "Elimina en bloque patrones personalizados de la organización y decide qué hacer con sus alertas."
submit: Ejecutar
result: notice
fields:
  - key: post_delete_action
    label: "Qué hacer con las alertas"
    type: select
    default: resolve_alerts
    options:
      - "delete_alerts"
      - "resolve_alerts"
args:
  org: "SiberIA-Solutions"
  patterns:
    - {"name":"Token interno"}
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> Borra los patrones y, según `post_delete_action`, también sus alertas.
