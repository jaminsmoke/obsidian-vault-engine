---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_A_DEPLOY_KEY"
nombre: "Crear clave de despliegue"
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
  - "Crear clave de despliegue"
---

# Crear clave de despliegue

Tool `GITHUB_CREATE_A_DEPLOY_KEY` · escritura · Despliegues y Pages.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_A_DEPLOY_KEY`
- **Familia**: Despliegues y Pages
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación.

Añade una clave SSH con acceso al repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_A_DEPLOY_KEY
label: Crear clave de despliegue
description: Añade una clave SSH con acceso al repositorio.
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
  - key: title
    label: "Título"
    default: deploy@servidor
  - key: key
    label: "Clave pública SSH"
    type: textarea
    required: true
    placeholder: "ssh-ed25519 AAAA..."
  - key: read_only
    label: "Solo lectura"
    type: checkbox
    default: true
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> Quien tenga la clave privada puede escribir en el repositorio si no se marca solo lectura.
