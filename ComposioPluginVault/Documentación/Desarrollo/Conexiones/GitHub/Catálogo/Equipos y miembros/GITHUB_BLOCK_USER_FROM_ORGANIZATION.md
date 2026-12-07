---
tags:
  - composio
  - github-tool
slug: "GITHUB_BLOCK_USER_FROM_ORGANIZATION"
nombre: "Bloquear a una cuenta en la organización"
familia: "Equipos y miembros"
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
  - "Bloquear a una cuenta en la organización"
---

# Bloquear a una cuenta en la organización

Tool `GITHUB_BLOCK_USER_FROM_ORGANIZATION` · escritura · Equipos y miembros.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_BLOCK_USER_FROM_ORGANIZATION`
- **Familia**: Equipos y miembros
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación.

Impide que la cuenta acceda a los repositorios de la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_BLOCK_USER_FROM_ORGANIZATION
label: Bloquear a una cuenta en la organización
description: "Impide que la cuenta acceda a los repositorios de la organización."
submit: Ejecutar
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: username
    label: "Cuenta"
    required: true
    default: "jaminsmoke"
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> La cuenta pierde acceso a todos los repositorios de la organización.
