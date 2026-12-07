---
tags:
  - composio
  - github-tool
slug: "GITHUB_REMOVE_USER_ACCESS_RESTRICTIONS"
nombre: "Quitar restricciones de acceso"
familia: "Usuarios y perfil"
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
  - "Quitar restricciones de acceso"
---

# Quitar restricciones de acceso

Tool `GITHUB_REMOVE_USER_ACCESS_RESTRICTIONS` · escritura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REMOVE_USER_ACCESS_RESTRICTIONS`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Elimina las restricciones de usuario de la rama: a partir de ahí, cualquiera con permiso de escritura puede empujar.

Elimina las restricciones de usuario de una rama protegida.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_REMOVE_USER_ACCESS_RESTRICTIONS
label: Quitar restricciones de acceso
description: Elimina las restricciones de usuario de una rama protegida.
submit: Quitar restricción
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
  - key: branch
    label: "Rama"
    required: true
    default: "main"
args:
  users:
    - jaminsmoke
```

> [!danger] Escritura
> Destructiva: abre la rama a cualquiera con permiso de escritura. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
