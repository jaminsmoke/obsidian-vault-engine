---
tags:
  - composio
  - github-tool
slug: "GITHUB_ORGS_REMOVE_MEMBERSHIP_FOR_USER"
nombre: "Quitar la pertenencia a la organización"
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
  - "Quitar la pertenencia a la organización"
---

# Quitar la pertenencia a la organización

Tool `GITHUB_ORGS_REMOVE_MEMBERSHIP_FOR_USER` · escritura · Equipos y miembros.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ORGS_REMOVE_MEMBERSHIP_FOR_USER`
- **Familia**: Equipos y miembros
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Quitarse a uno mismo como administrador puede dejar la organización sin dueños.

Saca a la cuenta de la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ORGS_REMOVE_MEMBERSHIP_FOR_USER
label: Quitar la pertenencia a la organización
description: "Saca a la cuenta de la organización."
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
> La cuenta pierde el acceso a todos los repositorios de la organización.
