---
tags:
  - composio
  - github-tool
slug: "GITHUB_CODE_SCANNING_DELETE_CODEQL_DATABASE"
nombre: "Borrar base de datos CodeQL"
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
  - "Borrar base de datos CodeQL"
---
# Borrar base de datos CodeQL

Tool `GITHUB_CODE_SCANNING_DELETE_CODEQL_DATABASE` · escritura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CODE_SCANNING_DELETE_CODEQL_DATABASE`
- **Familia**: Seguridad
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. El borrado es inmediato y el siguiente análisis tiene que reconstruir la base.

Elimina la base de datos CodeQL de un lenguaje en el repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CODE_SCANNING_DELETE_CODEQL_DATABASE
label: "Borrar base de datos CodeQL"
description: "Elimina la base de datos CodeQL de un lenguaje en el repositorio."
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
args:
  owner: "jaminsmoke"
  repo: "PersonalBar"
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> Borra la base CodeQL del lenguaje; los análisis siguientes parten de cero.
