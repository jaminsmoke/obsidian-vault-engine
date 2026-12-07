---
tags:
  - composio
  - github-tool
slug: "GITHUB_DISABLE_A_CUSTOM_PROTECTION_RULE_FOR_AN_ENVIRONMENT"
nombre: "Desactivar regla de protección personalizada"
familia: "Despliegues y Pages"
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
  - "Desactivar regla de protección personalizada"
---

# Desactivar regla de protección personalizada

Tool `GITHUB_DISABLE_A_CUSTOM_PROTECTION_RULE_FOR_AN_ENVIRONMENT` · escritura · Despliegues y Pages.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DISABLE_A_CUSTOM_PROTECTION_RULE_FOR_AN_ENVIRONMENT`
- **Familia**: Despliegues y Pages
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación.

Desactiva una regla de protección de un entorno.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DISABLE_A_CUSTOM_PROTECTION_RULE_FOR_AN_ENVIRONMENT
label: Desactivar regla de protección personalizada
description: Desactiva una regla de protección de un entorno.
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
    default: PersonalBar
  - key: environment_name
    label: "Entorno"
    required: true
    default: github-pages
  - key: protection_rule_id
    label: "Id de la regla"
    type: number
    required: true
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> Los despliegues dejan de pasar por esa comprobación.
