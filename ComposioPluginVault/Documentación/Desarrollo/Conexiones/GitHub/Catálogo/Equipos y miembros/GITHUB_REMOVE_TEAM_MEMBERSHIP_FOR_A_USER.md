---
tags:
  - composio
  - github-tool
slug: "GITHUB_REMOVE_TEAM_MEMBERSHIP_FOR_A_USER"
nombre: "Quitar a una cuenta de un equipo (variante)"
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
  - "Quitar a una cuenta de un equipo (variante)"
---

# Quitar a una cuenta de un equipo (variante)

Tool `GITHUB_REMOVE_TEAM_MEMBERSHIP_FOR_A_USER` · escritura · Equipos y miembros.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REMOVE_TEAM_MEMBERSHIP_FOR_A_USER`
- **Familia**: Equipos y miembros
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. `SiberIA-Solutions` no tiene equipos (0), así que el slug `core` no existe y la operación fallaría con 404.

Misma operación que la anterior, con el orden de argumentos invertido.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_REMOVE_TEAM_MEMBERSHIP_FOR_A_USER
label: Quitar a una cuenta de un equipo (variante)
description: "Misma operación que la anterior, con el orden de argumentos invertido."
submit: Ejecutar
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: team_slug
    label: "Equipo"
    required: true
    default: "core"
  - key: username
    label: "Cuenta"
    required: true
    default: "jaminsmoke"
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> La cuenta pierde los permisos que heredaba del equipo.
