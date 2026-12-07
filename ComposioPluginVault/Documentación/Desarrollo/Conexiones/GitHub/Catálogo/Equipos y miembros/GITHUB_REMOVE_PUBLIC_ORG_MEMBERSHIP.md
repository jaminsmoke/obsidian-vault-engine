---
tags:
  - composio
  - github-tool
slug: "GITHUB_REMOVE_PUBLIC_ORG_MEMBERSHIP"
nombre: "Ocultar tu pertenencia pública"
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
  - "Ocultar tu pertenencia pública"
---

# Ocultar tu pertenencia pública

Tool `GITHUB_REMOVE_PUBLIC_ORG_MEMBERSHIP` · escritura · Equipos y miembros.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REMOVE_PUBLIC_ORG_MEMBERSHIP`
- **Familia**: Equipos y miembros
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación.

Deja de mostrar públicamente tu pertenencia a la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_REMOVE_PUBLIC_ORG_MEMBERSHIP
label: Ocultar tu pertenencia pública
description: "Deja de mostrar públicamente tu pertenencia a la organización."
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
> Tu pertenencia deja de ser visible en el perfil.
