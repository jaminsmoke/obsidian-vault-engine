---
tags:
  - composio
  - github-tool
slug: "GITHUB_REMOVE_OUTSIDE_COLLABORATOR_FROM_AN_ORGANIZATION"
nombre: "Quitar un colaborador externo de la organización"
familia: "Colaboradores e invitaciones"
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
  - "Quitar un colaborador externo de la organización"
---

# Quitar un colaborador externo de la organización

Tool `GITHUB_REMOVE_OUTSIDE_COLLABORATOR_FROM_AN_ORGANIZATION` · escritura · Colaboradores e invitaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REMOVE_OUTSIDE_COLLABORATOR_FROM_AN_ORGANIZATION`
- **Familia**: Colaboradores e invitaciones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `admin:org`. La persona debe ser colaborador externo; si es miembro, la API responde 422. Revoca el acceso a todos los repositorios de la organización.

Expulsa a un colaborador externo de la organización y de todos sus repositorios.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_REMOVE_OUTSIDE_COLLABORATOR_FROM_AN_ORGANIZATION
label: Quitar un colaborador externo de la organización
description: Expulsa a un colaborador externo de la organización y de todos sus repositorios.
submit: Quitar externo
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: username
    label: "Usuario"
    required: true
    default: "jaminsmoke"
```

> [!danger] Escritura
> Destructiva: corta todo el acceso de esa persona a los repositorios de la organización. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
