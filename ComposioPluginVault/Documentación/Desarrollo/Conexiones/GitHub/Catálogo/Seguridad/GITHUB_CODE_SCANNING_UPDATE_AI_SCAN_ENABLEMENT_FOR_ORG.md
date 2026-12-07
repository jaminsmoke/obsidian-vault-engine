---
tags:
  - composio
  - github-tool
slug: "GITHUB_CODE_SCANNING_UPDATE_AI_SCAN_ENABLEMENT_FOR_ORG"
nombre: "Activar AI Scan en una organización"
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
  - "Activar AI Scan en una organización"
---
# Activar AI Scan en una organización

Tool `GITHUB_CODE_SCANNING_UPDATE_AI_SCAN_ENABLEMENT_FOR_ORG` · escritura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CODE_SCANNING_UPDATE_AI_SCAN_ENABLEMENT_FOR_ORG`
- **Familia**: Seguridad
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Requiere administración de la organización; AI Scan puede no estar disponible para la cuenta.

Cambia el escaneo con IA para todos los repositorios de la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CODE_SCANNING_UPDATE_AI_SCAN_ENABLEMENT_FOR_ORG
label: "Activar AI Scan en una organización"
description: "Cambia el escaneo con IA para todos los repositorios de la organización."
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
  org: "SiberIA-Solutions"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
