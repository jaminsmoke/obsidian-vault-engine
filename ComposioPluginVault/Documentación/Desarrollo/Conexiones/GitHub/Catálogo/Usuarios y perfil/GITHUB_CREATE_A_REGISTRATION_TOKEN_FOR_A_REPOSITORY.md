---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_A_REGISTRATION_TOKEN_FOR_A_REPOSITORY"
nombre: "Crear un token de registro"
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
  - "Crear un token de registro"
---

# Crear un token de registro

Tool `GITHUB_CREATE_A_REGISTRATION_TOKEN_FOR_A_REPOSITORY` · escritura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_A_REGISTRATION_TOKEN_FOR_A_REPOSITORY`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. El token da de alta runners autohospedados en el repositorio y hay que guardarlo al momento: no se vuelve a mostrar.

Genera un token temporal para registrar runners autohospedados.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_A_REGISTRATION_TOKEN_FOR_A_REPOSITORY
label: Crear un token de registro
description: Genera un token temporal para registrar runners autohospedados.
submit: Crear token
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
```

> [!danger] Escritura
> Destructiva para la seguridad: el token permite registrar runners que ejecutan código en el repositorio. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
