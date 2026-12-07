---
tags:
  - composio
  - github-tool
slug: "GITHUB_ORGS_SET_PUBLIC_MEMBERSHIP_FOR_AUTHENTICATED_USER"
nombre: "Hacer pública tu pertenencia"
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
  - "Hacer pública tu pertenencia"
---

# Hacer pública tu pertenencia

Tool `GITHUB_ORGS_SET_PUBLIC_MEMBERSHIP_FOR_AUTHENTICATED_USER` · escritura · Equipos y miembros.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ORGS_SET_PUBLIC_MEMBERSHIP_FOR_AUTHENTICATED_USER`
- **Familia**: Equipos y miembros
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Solo la propia cuenta puede hacer pública su pertenencia.

Muestra públicamente que perteneces a la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ORGS_SET_PUBLIC_MEMBERSHIP_FOR_AUTHENTICATED_USER
label: Hacer pública tu pertenencia
description: "Muestra públicamente que perteneces a la organización."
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

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
