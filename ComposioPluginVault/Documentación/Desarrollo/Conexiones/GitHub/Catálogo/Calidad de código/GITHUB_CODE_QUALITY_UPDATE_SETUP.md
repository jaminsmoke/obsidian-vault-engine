---
tags:
  - composio
  - github-tool
slug: "GITHUB_CODE_QUALITY_UPDATE_SETUP"
nombre: "Configurar la calidad de código"
familia: "Calidad de código"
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
  - "Configurar la calidad de código"
---

# Configurar la calidad de código

Tool `GITHUB_CODE_QUALITY_UPDATE_SETUP` · escritura · Calidad de código.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CODE_QUALITY_UPDATE_SETUP`
- **Familia**: Calidad de código
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. La función es nueva y la cuenta de prueba no tiene datos, así que no hay una configuración real que mostrar. `languages` va en `args` porque es una lista de lenguajes.

Activa o desactiva el análisis de calidad de código de un repositorio y elige lenguajes, runner y hallazgos de IA.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CODE_QUALITY_UPDATE_SETUP
label: Configurar la calidad de código
description: Activa o desactiva el análisis de calidad de código de un repositorio y elige lenguajes, runner y hallazgos de IA.
submit: Guardar configuración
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
  - key: state
    label: "Estado"
    type: select
    options:
      - configured
      - not-configured
    required: true
    default: "configured"
  - key: runner_type
    label: "Runner"
    type: select
    options:
      - standard
      - labeled
    default: "standard"
  - key: ai_findings_option
    label: "Hallazgos de IA"
    type: select
    options:
      - disabled
      - on_push
    default: "disabled"
args:
  languages:
    - java
    - typescript
```

> [!warning] Escritura
> Cambia la configuración de análisis del repositorio y puede consumir minutos de Actions. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
