---
tags:
  - composio
  - github-tool
slug: "GITHUB_ADD_USER_ACCESS_RESTRICTIONS"
nombre: "Añadir restricciones de acceso de usuario"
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
  - "Añadir restricciones de acceso de usuario"
---

# Añadir restricciones de acceso de usuario

Tool `GITHUB_ADD_USER_ACCESS_RESTRICTIONS` · escritura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ADD_USER_ACCESS_RESTRICTIONS`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. `users` es una lista de logins y va en `args`; la rama debe estar protegida y sin restricciones previas, o hay que usar `SET`.

Permite empujar a una rama protegida solo a los usuarios indicados.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ADD_USER_ACCESS_RESTRICTIONS
label: Añadir restricciones de acceso de usuario
description: Permite empujar a una rama protegida solo a los usuarios indicados.
submit: Añadir restricción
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

> [!warning] Escritura
> Restringe quién puede empujar a la rama; el resto pierde el acceso. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
