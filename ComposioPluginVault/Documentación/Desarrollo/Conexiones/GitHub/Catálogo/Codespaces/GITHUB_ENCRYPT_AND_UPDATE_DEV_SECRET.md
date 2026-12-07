---
tags:
  - composio
  - github-tool
slug: "GITHUB_ENCRYPT_AND_UPDATE_DEV_SECRET"
nombre: "Crear o actualizar un secreto de codespace"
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
  - "Crear o actualizar un secreto de codespace"
---

# Crear o actualizar un secreto de codespace

Tool `GITHUB_ENCRYPT_AND_UPDATE_DEV_SECRET` · escritura · Codespaces.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ENCRYPT_AND_UPDATE_DEV_SECRET`
- **Familia**: Codespaces
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. El valor se cifra con la clave pública del repositorio; **no escribas el secreto real en la nota**. Con `key_id` y `encrypted_value` en `args` se envía ya cifrado.

Crea o reemplaza un secreto de Codespaces de un repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ENCRYPT_AND_UPDATE_DEV_SECRET
label: Crear o actualizar un secreto de codespace
description: Crea o reemplaza un secreto de Codespaces de un repositorio.
submit: Guardar secreto
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: "jaminsmoke"
  - key: repo
    label: "Repositorio"
    required: true
    default: "obsidian-composio-tools"
  - key: secret_name
    label: "Nombre del secreto"
    required: true
    default: "TOKEN_PRUEBA"
  - key: secret_value
    label: "Valor"
    type: textarea
    default: "valor-de-ejemplo"
```

> [!warning] Escritura
> Cualquiera con acceso al codespace puede leer el secreto; guárdalo solo en el panel. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
