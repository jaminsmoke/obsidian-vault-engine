---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_A_GITHUB_APP_FROM_A_MANIFEST"
nombre: "Crear una App desde un manifiesto"
familia: "Apps y tokens"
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
  - "Crear una App desde un manifiesto"
---

# Crear una App desde un manifiesto

Tool `GITHUB_CREATE_A_GITHUB_APP_FROM_A_MANIFEST` · escritura · Apps y tokens.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_A_GITHUB_APP_FROM_A_MANIFEST`
- **Familia**: Apps y tokens
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el bloque pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y no hay una App propia. `code` es el código temporal que GitHub devuelve al final del flujo de manifiesto y caduca en una hora.

Completa el flujo de manifiesto y cambia el código por la App con sus credenciales.

> [!info] Autenticación
> Última etapa del flujo de manifiesto: se llama con el `code` temporal, sin token de usuario ni JWT. Es el único paso que no exige credenciales previas.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_A_GITHUB_APP_FROM_A_MANIFEST
label: Crear una App desde un manifiesto
description: Completa el flujo de manifiesto y cambia el código por la App con sus credenciales.
submit: Crear App
result: notice
fields:
  - key: code
    label: "Código temporal del manifiesto"
    required: true
```

> [!warning] Escritura
> Crea una App real en la cuenta y devuelve su clave privada y su client secret: trátalos como credenciales y no los dejes en la nota. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
