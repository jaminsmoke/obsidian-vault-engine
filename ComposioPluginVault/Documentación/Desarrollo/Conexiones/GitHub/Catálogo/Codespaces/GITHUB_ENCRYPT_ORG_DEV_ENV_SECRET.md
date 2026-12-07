---
tags:
  - composio
  - github-tool
slug: "GITHUB_ENCRYPT_ORG_DEV_ENV_SECRET"
nombre: "Crear un secreto de codespace de organización"
familia: "Codespaces"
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
  - "Crear un secreto de codespace de organización"
---

# Crear un secreto de codespace de organización

Tool `GITHUB_ENCRYPT_ORG_DEV_ENV_SECRET` · escritura · Codespaces.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ENCRYPT_ORG_DEV_ENV_SECRET`
- **Familia**: Codespaces
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: falta `admin:org`. `visibility` decide el alcance y `selected_repository_ids` va en `args`; el valor se cifra con la clave pública de la organización y no debe escribirse en la nota.

Crea o reemplaza un secreto de Codespaces de la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ENCRYPT_ORG_DEV_ENV_SECRET
label: Crear un secreto de codespace de organización
description: Crea o reemplaza un secreto de Codespaces de la organización.
submit: Guardar secreto
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: secret_name
    label: "Nombre del secreto"
    required: true
    default: "TOKEN_PRUEBA"
  - key: secret_value
    label: "Valor"
    type: textarea
    default: "valor-de-ejemplo"
  - key: visibility
    label: "Visibilidad"
    type: select
    options:
      - all
      - private
      - selected
    required: true
    default: "private"
args:
  selected_repository_ids:
    - 123456789
```

> [!warning] Escritura
> Con visibilidad `all` todos los repositorios de la organización leen el secreto. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
