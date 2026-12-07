---
tags:
  - composio
  - github-tool
slug: "GITHUB_CODE_SCANNING_COMMIT_AUTOFIX"
nombre: "Aplicar un autofix de code scanning"
familia: "Commits y git"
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
  - "Aplicar un autofix de code scanning"
---

# Aplicar un autofix de code scanning

Tool `GITHUB_CODE_SCANNING_COMMIT_AUTOFIX` · escritura · Commits y git.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CODE_SCANNING_COMMIT_AUTOFIX`
- **Familia**: Commits y git
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Escribe un commit con la corrección propuesta por GitHub desde la rama por defecto; `alert_number` es el número de la alerta, no el del aviso.

Confirma la corrección automática de una alerta de code scanning.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CODE_SCANNING_COMMIT_AUTOFIX
label: Aplicar un autofix de code scanning
description: Confirma la corrección automática de una alerta de code scanning.
submit: Aplicar autofix
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: "jaminsmoke"
  - key: repo
    label: "Repositorio"
    required: true
    default: "PersonalBar"
  - key: alert_number
    label: "Número de alerta"
    type: number
    required: true
  - key: message
    label: "Mensaje del commit"
    type: textarea
  - key: target_ref
    label: "Rama destino"
```

> [!warning] Escritura
> Añade un commit generado automáticamente a la rama indicada. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
