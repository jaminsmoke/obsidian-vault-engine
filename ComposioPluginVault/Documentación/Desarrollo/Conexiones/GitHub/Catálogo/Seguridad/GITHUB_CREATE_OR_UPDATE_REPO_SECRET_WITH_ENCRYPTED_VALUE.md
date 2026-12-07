---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_OR_UPDATE_REPO_SECRET_WITH_ENCRYPTED_VALUE"
nombre: "Guardar secreto de repositorio"
familia: "Seguridad"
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
  - "Guardar secreto de repositorio"
---
# Guardar secreto de repositorio

Tool `GITHUB_CREATE_OR_UPDATE_REPO_SECRET_WITH_ENCRYPTED_VALUE` · escritura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_OR_UPDATE_REPO_SECRET_WITH_ENCRYPTED_VALUE`
- **Familia**: Seguridad
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. El valor debe venir cifrado con la clave pública del repositorio (`key_id` y `encrypted_value` en base64); la tool no cifra por ti.

Crea o reemplaza un secreto de Actions en el repositorio con un valor ya cifrado.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_OR_UPDATE_REPO_SECRET_WITH_ENCRYPTED_VALUE
label: "Guardar secreto de repositorio"
description: "Crea o reemplaza un secreto de Actions en el repositorio con un valor ya cifrado."
submit: Ejecutar
result: notice
fields:
  - key: secret_name
    label: "Nombre"
    required: true
    default: DEPLOY_TOKEN
  - key: key_id
    label: "Key id"
    required: true
    placeholder: "568250167242205012"
  - key: encrypted_value
    label: "Valor cifrado"
    type: textarea
    required: true
    placeholder: "base64 del valor cifrado con libsodium"
args:
  owner: "jaminsmoke"
  repo: "hibernation-harness"
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> Si el secreto existe, su valor anterior se pierde.
