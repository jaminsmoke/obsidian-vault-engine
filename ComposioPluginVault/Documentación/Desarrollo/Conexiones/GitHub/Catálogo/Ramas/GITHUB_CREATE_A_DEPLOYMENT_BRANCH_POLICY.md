---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_A_DEPLOYMENT_BRANCH_POLICY"
nombre: "Crear una política de ramas de despliegue"
familia: "Ramas"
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
  - "Crear una política de ramas de despliegue"
---

# Crear una política de ramas de despliegue

Tool `GITHUB_CREATE_A_DEPLOYMENT_BRANCH_POLICY` · escritura · Ramas.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_A_DEPLOYMENT_BRANCH_POLICY`
- **Familia**: Ramas
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Va asociada a un entorno existente y el patrón usa `File.fnmatch` (donde `*` no cruza `/`); `type` elige ramas o tags.

Añade una política que limita qué ramas o tags pueden desplegar en un entorno.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_A_DEPLOYMENT_BRANCH_POLICY
label: Crear una política de ramas de despliegue
description: Añade una política que limita qué ramas o tags pueden desplegar en un entorno.
submit: Crear política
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
  - key: environment_name
    label: "Entorno"
    required: true
    default: "production"
  - key: name
    label: "Patrón"
    required: true
    default: "main"
  - key: type
    label: "Tipo"
    type: select
    options:
      - branch
      - tag
    required: true
    default: "branch"
```

> [!warning] Escritura
> Restringe los despliegues del entorno a las referencias que casen con el patrón. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
