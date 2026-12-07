---
tags:
  - composio
  - github-tool
slug: "GITHUB_ORGS_UPDATE_MEMBERSHIP_FOR_AUTHENTICATED_USER"
nombre: "Cambiar tu estado de pertenencia"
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
  - "Cambiar tu estado de pertenencia"
---

# Cambiar tu estado de pertenencia

Tool `GITHUB_ORGS_UPDATE_MEMBERSHIP_FOR_AUTHENTICATED_USER` · escritura · Equipos y miembros.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ORGS_UPDATE_MEMBERSHIP_FOR_AUTHENTICATED_USER`
- **Familia**: Equipos y miembros
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Es una mutación de GraphQL sobre tu propia cuenta.

Cambia el estado de tu pertenencia a la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ORGS_UPDATE_MEMBERSHIP_FOR_AUTHENTICATED_USER
label: Cambiar tu estado de pertenencia
description: "Cambia el estado de tu pertenencia a la organización."
submit: Ejecutar
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: state
    label: "Estado"
    type: select
    default: "active"
    options:
      - "active"
      - "pending"
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> Con `pending` la pertenencia deja de estar activa y pierdes el acceso hasta que se apruebe.
