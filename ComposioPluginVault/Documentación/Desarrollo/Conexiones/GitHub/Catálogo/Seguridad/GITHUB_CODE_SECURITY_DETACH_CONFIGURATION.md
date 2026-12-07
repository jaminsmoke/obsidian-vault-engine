---
tags:
  - composio
  - github-tool
slug: "GITHUB_CODE_SECURITY_DETACH_CONFIGURATION"
nombre: "Desvincular configuración"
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
  - "Desvincular configuración"
---
# Desvincular configuración

Tool `GITHUB_CODE_SECURITY_DETACH_CONFIGURATION` · escritura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CODE_SECURITY_DETACH_CONFIGURATION`
- **Familia**: Seguridad
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. `selected_repository_ids` es una lista de ids numéricos y va en `args`. Requiere GHAS.

Quita la configuración de seguridad de código a los repositorios indicados.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CODE_SECURITY_DETACH_CONFIGURATION
label: "Desvincular configuración"
description: "Quita la configuración de seguridad de código a los repositorios indicados."
submit: Ejecutar
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: SiberIA-Solutions
args:
  selected_repository_ids:
    - 101
    - 102
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> Los repositorios quedan sin esa configuración de seguridad.
