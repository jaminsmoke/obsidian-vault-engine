---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_OR_UPDATE_AN_ENVIRONMENT_SECRET"
nombre: "Crear o actualizar secreto de entorno"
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
  - "Crear o actualizar secreto de entorno"
---

# Crear o actualizar secreto de entorno

Tool `GITHUB_CREATE_OR_UPDATE_AN_ENVIRONMENT_SECRET` · escritura · Despliegues y Pages.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_OR_UPDATE_AN_ENVIRONMENT_SECRET`
- **Familia**: Despliegues y Pages
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. El valor hay que cifrarlo con la clave pública del entorno antes de enviarlo; el texto plano no se acepta.

Guarda un secreto cifrado en el entorno.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_OR_UPDATE_AN_ENVIRONMENT_SECRET
label: Crear o actualizar secreto de entorno
description: Guarda un secreto cifrado en el entorno.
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
  - key: environment_name
    label: "Entorno"
    required: true
    default: github-pages
  - key: secret_name
    label: "Nombre"
    required: true
    default: COMPOSIO_API_KEY
  - key: encrypted_value
    label: "Valor cifrado"
    type: textarea
    required: true
  - key: key_id
    label: "Id de la clave"
    required: true
    placeholder: "3380204578043523366"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
