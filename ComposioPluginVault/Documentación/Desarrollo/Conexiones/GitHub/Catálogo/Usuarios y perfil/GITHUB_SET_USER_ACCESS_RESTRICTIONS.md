---
tags:
  - composio
  - github-tool
slug: "GITHUB_SET_USER_ACCESS_RESTRICTIONS"
nombre: "Definir restricciones de acceso"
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
  - "Definir restricciones de acceso"
---

# Definir restricciones de acceso

Tool `GITHUB_SET_USER_ACCESS_RESTRICTIONS` · escritura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_SET_USER_ACCESS_RESTRICTIONS`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Reemplaza la lista completa de usuarios de la rama protegida (va en `args`); con una lista vacía se quitan todas las restricciones.

Reemplaza los usuarios autorizados a empujar a una rama protegida.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_SET_USER_ACCESS_RESTRICTIONS
label: Definir restricciones de acceso
description: Reemplaza los usuarios autorizados a empujar a una rama protegida.
submit: Guardar restricción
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
> Define el acceso de empuje a la rama; una lista vacía equivale a no restringir. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
