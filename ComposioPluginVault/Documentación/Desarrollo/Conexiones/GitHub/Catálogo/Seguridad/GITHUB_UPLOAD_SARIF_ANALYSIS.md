---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPLOAD_SARIF_ANALYSIS"
nombre: "Subir análisis SARIF"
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
  - "Subir análisis SARIF"
---
# Subir análisis SARIF

Tool `GITHUB_UPLOAD_SARIF_ANALYSIS` · escritura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPLOAD_SARIF_ANALYSIS`
- **Familia**: Seguridad
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. `sarif` es el documento completo (texto o base64 según `validate`). Necesita el `commit_sha` real de la rama indicada.

Sube un resultado SARIF como análisis de code scanning para un commit y una referencia.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_UPLOAD_SARIF_ANALYSIS
label: "Subir análisis SARIF"
description: "Sube un resultado SARIF como análisis de code scanning para un commit y una referencia."
submit: Ejecutar
result: notice
fields:
  - key: commit_sha
    label: "Commit"
    required: true
    placeholder: "a8f1921"
  - key: ref
    label: "Referencia"
    required: true
    default: refs/heads/main
  - key: sarif
    label: "SARIF"
    type: textarea
    required: true
    placeholder: "{\"version\":\"2.1.0\",\"runs\":[]}"
  - key: tool_name
    label: "Herramienta"
    placeholder: "CodeQL"
  - key: validate
    label: "Validar"
    type: checkbox
    default: true
args:
  owner: "jaminsmoke"
  repo: "PersonalBar"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
