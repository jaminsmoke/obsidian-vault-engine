---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_DEPLOY_KEY"
nombre: "Borrar clave de despliegue"
familia: "Despliegues y Pages"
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
  - "Borrar clave de despliegue"
---

# Borrar clave de despliegue

Tool `GITHUB_DELETE_DEPLOY_KEY` · escritura · Despliegues y Pages.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_DEPLOY_KEY`
- **Familia**: Despliegues y Pages
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación.

Elimina una clave SSH del repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_DEPLOY_KEY
label: Borrar clave de despliegue
description: Elimina una clave SSH del repositorio.
submit: Ejecutar
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: jaminsmoke
  - key: repo
    label: "Repositorio"
    required: true
    default: PersonalBar
  - key: key_id
    label: "Id de la clave"
    type: number
    required: true
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> Quien usara esa clave pierde el acceso al repositorio.
