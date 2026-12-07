---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_A_TEAM"
nombre: "Crear un equipo"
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
  - "Crear un equipo"
---

# Crear un equipo

Tool `GITHUB_CREATE_A_TEAM` · escritura · Equipos y miembros.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_A_TEAM`
- **Familia**: Equipos y miembros
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. `maintainers` y `repo_names` van en `args` porque son listas.

Crea un equipo en la organización, con privacidad y permisos por defecto.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_A_TEAM
label: Crear un equipo
description: "Crea un equipo en la organización, con privacidad y permisos por defecto."
submit: Ejecutar
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: name
    label: "Nombre"
    required: true
    default: "Plataforma"
  - key: privacy
    label: "Privacidad"
    type: select
    default: "closed"
    options:
      - "closed"
      - "secret"
  - key: permission
    label: "Permiso por defecto"
    type: select
    default: "pull"
    options:
      - "pull"
      - "push"
      - "admin"
  - key: description
    label: "Descripción"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
