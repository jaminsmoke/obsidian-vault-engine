---
tags:
  - composio
  - github-tool
slug: "GITHUB_REPOS_DISABLE_AUTOMATED_SECURITY_FIXES"
nombre: "Desactivar arreglos automáticos"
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
  - "Desactivar arreglos automáticos"
---
# Desactivar arreglos automáticos

Tool `GITHUB_REPOS_DISABLE_AUTOMATED_SECURITY_FIXES` · escritura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REPOS_DISABLE_AUTOMATED_SECURITY_FIXES`
- **Familia**: Seguridad
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Deja de abrir pull requests de arreglo para las alertas de Dependabot.

Apaga las actualizaciones de seguridad de Dependabot en el repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_REPOS_DISABLE_AUTOMATED_SECURITY_FIXES
label: "Desactivar arreglos automáticos"
description: "Apaga las actualizaciones de seguridad de Dependabot en el repositorio."
submit: Ejecutar
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: jaminsmoke
  - key: repo
    label: "Repositorio"
    required: true
    default: hibernation-harness
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> Las alertas dejan de tener PR de arreglo automático.
