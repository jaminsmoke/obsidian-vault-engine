---
tags:
  - composio
  - github-tool
slug: "GITHUB_ADD_A_REPOSITORY_COLLABORATOR"
nombre: "Añadir un colaborador a un repositorio"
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
  - "Añadir un colaborador a un repositorio"
---

# Añadir un colaborador a un repositorio

Tool `GITHUB_ADD_A_REPOSITORY_COLLABORATOR` · escritura · Colaboradores e invitaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ADD_A_REPOSITORY_COLLABORATOR`
- **Familia**: Colaboradores e invitaciones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Otorga acceso real al repositorio; en repositorios personales el permiso queda en `push` y solo los de organización admiten otro nivel. Si la persona ya colabora, actualiza su permiso en vez de duplicarlo.

Añade a una persona como colaboradora de un repositorio con un nivel de permiso.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ADD_A_REPOSITORY_COLLABORATOR
label: Añadir un colaborador a un repositorio
description: Añade a una persona como colaboradora de un repositorio con un nivel de permiso.
submit: Añadir colaborador
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: "jaminsmoke"
  - key: repo
    label: "Repositorio"
    required: true
    default: "PersonalBar"
  - key: username
    label: "Usuario"
    required: true
    default: "jaminsmoke"
  - key: permission
    label: "Permiso"
    type: select
    options:
      - pull
      - triage
      - push
      - maintain
      - admin
    required: true
    default: "push"
```

> [!warning] Escritura
> Concede acceso al código y puede permitir escritura o administración según el permiso elegido. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
