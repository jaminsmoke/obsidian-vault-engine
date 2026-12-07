---
tags:
  - composio
  - github-tool
slug: "GITHUB_CODE_SCANNING_CREATE_VARIANT_ANALYSIS"
nombre: "Crear variant analysis"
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
  - "Crear variant analysis"
---
# Crear variant analysis

Tool `GITHUB_CODE_SCANNING_CREATE_VARIANT_ANALYSIS` · escritura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CODE_SCANNING_CREATE_VARIANT_ANALYSIS`
- **Familia**: Seguridad
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Necesita un `query_pack` válido (`owner/repo`); la cuenta no tiene ninguno creado. `repositories` es una lista y va en `args`.

Lanza un análisis de variantes de CodeQL sobre un repositorio y un query pack.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CODE_SCANNING_CREATE_VARIANT_ANALYSIS
label: "Crear variant analysis"
description: "Lanza un análisis de variantes de CodeQL sobre un repositorio y un query pack."
submit: Ejecutar
result: notice
fields:
  - key: language
    label: "Lenguaje"
    type: select
    required: true
    default: javascript
    options:
      - "actions"
      - "cpp"
      - "csharp"
      - "go"
      - "java"
      - "javascript"
      - "python"
      - "ruby"
      - "rust"
      - "swift"
  - key: query_pack
    label: "Query pack"
    required: true
    default: github/codeql
args:
  owner: "jaminsmoke"
  repo: "PersonalBar"
  repositories:
    - jaminsmoke/PersonalBar
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
