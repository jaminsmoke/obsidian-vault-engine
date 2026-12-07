---
tags:
  - composio
  - github-tool
slug: "GITHUB_REMOVE_AN_ORGANIZATION_MEMBER"
nombre: "Expulsar a un miembro de la organización"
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
  - "Expulsar a un miembro de la organización"
---

# Expulsar a un miembro de la organización

Tool `GITHUB_REMOVE_AN_ORGANIZATION_MEMBER` · escritura · Equipos y miembros.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REMOVE_AN_ORGANIZATION_MEMBER`
- **Familia**: Equipos y miembros
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación.

Elimina a la cuenta de la organización y de sus equipos.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_REMOVE_AN_ORGANIZATION_MEMBER
label: Expulsar a un miembro de la organización
description: "Elimina a la cuenta de la organización y de sus equipos."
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
> La cuenta sale de la organización y de todos sus equipos.
