---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_OR_UPDATE_A_SECRET_FOR_THE_AUTHENTICATED_USER"
nombre: "Crear o actualizar un secreto"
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
  - "Crear o actualizar un secreto"
---

# Crear o actualizar un secreto

Tool `GITHUB_CREATE_OR_UPDATE_A_SECRET_FOR_THE_AUTHENTICATED_USER` · escritura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_OR_UPDATE_A_SECRET_FOR_THE_AUTHENTICATED_USER`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Exige `key_id` y `encrypted_value` cifrado con la clave pública de la cuenta; **el secreto nunca se escribe en la nota**, se envía desde el panel. `selected_repository_ids` va en `args`.

Crea o reemplaza un secreto de Codespaces de la cuenta autenticada.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_OR_UPDATE_A_SECRET_FOR_THE_AUTHENTICATED_USER
label: Crear o actualizar un secreto
description: Crea o reemplaza un secreto de Codespaces de la cuenta autenticada.
submit: Guardar secreto
result: notice
fields:
  - key: secret_name
    label: "Nombre del secreto"
    required: true
    default: "EXAMPLE_SECRET"
```

> [!danger] Escritura
> Reemplaza un secreto existente y puede romper los codespaces que lo usan. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
