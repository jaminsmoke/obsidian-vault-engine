---
tags:
  - composio
  - github-tool
slug: "GITHUB_REMOVE_USER_AS_A_COLLABORATOR"
nombre: "Quitar un colaborador de un proyecto clásico"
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
  - "Quitar un colaborador de un proyecto clásico"
---

# Quitar un colaborador de un proyecto clásico

Tool `GITHUB_REMOVE_USER_AS_A_COLLABORATOR` · escritura · Colaboradores e invitaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REMOVE_USER_AS_A_COLLABORATOR`
- **Familia**: Colaboradores e invitaciones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. El endpoint de colaboradores de **Projects (classic) está retirado**, así que la llamada falla aunque se active la escritura; en Projects v2 no hay reemplazo directo y hay que quitar el acceso desde el proyecto.

Quitaba a una persona de los colaboradores de un proyecto clásico.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_REMOVE_USER_AS_A_COLLABORATOR
label: Quitar un colaborador de un proyecto clásico
description: Quitaba a una persona de los colaboradores de un proyecto clásico.
submit: Quitar del proyecto
result: notice
fields:
  - key: project_id
    label: "ID del proyecto"
    type: number
    required: true
  - key: username
    label: "Usuario"
    required: true
    default: "jaminsmoke"
```

> [!warning] Escritura
> El endpoint está retirado: no otorga ni quita nada, solo devuelve error. Se documenta el contrato para no dejarlo sin ficha. No se ejecutó durante la documentación.
