---
tags:
  - composio
  - github-tool
slug: "GITHUB_CODE_SCANNING_UPDATE_AI_SCAN_ENABLEMENT"
nombre: "Activar AI Scan en un repositorio"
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
  - "Activar AI Scan en un repositorio"
---
# Activar AI Scan en un repositorio

Tool `GITHUB_CODE_SCANNING_UPDATE_AI_SCAN_ENABLEMENT` · escritura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CODE_SCANNING_UPDATE_AI_SCAN_ENABLEMENT`
- **Familia**: Seguridad
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. AI Scan es una función en despliegue progresivo; la cuenta puede recibir 403 si no está habilitada.

Enciende o apaga el escaneo con IA en el repositorio, por separado para pull requests y para el repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CODE_SCANNING_UPDATE_AI_SCAN_ENABLEMENT
label: "Activar AI Scan en un repositorio"
description: "Enciende o apaga el escaneo con IA en el repositorio, por separado para pull requests y para el repositorio."
submit: Ejecutar
result: notice
fields:
  - key: pr_scan
    label: "Escaneo en pull requests"
    type: select
    default: enabled
    options:
      - "enabled"
      - "disabled"
  - key: repository_scan
    label: "Escaneo del repositorio"
    type: select
    default: enabled
    options:
      - "enabled"
      - "disabled"
args:
  owner: "jaminsmoke"
  repo: "hibernation-harness"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
