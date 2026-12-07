---
tags:
  - composio
  - github-tool
slug: "GITHUB_SECRET_SCANNING_CREATE_PUSH_PROTECTION_BYPASS"
nombre: "Permitir un push bloqueado"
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
  - "Permitir un push bloqueado"
---
# Permitir un push bloqueado

Tool `GITHUB_SECRET_SCANNING_CREATE_PUSH_PROTECTION_BYPASS` · escritura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_SECRET_SCANNING_CREATE_PUSH_PROTECTION_BYPASS`
- **Familia**: Seguridad
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Necesita el `placeholder_id` del aviso de push protection; sin un bloqueo real no hay id que enviar.

Registra un bypass de push protection para un secreto concreto.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_SECRET_SCANNING_CREATE_PUSH_PROTECTION_BYPASS
label: "Permitir un push bloqueado"
description: "Registra un bypass de push protection para un secreto concreto."
submit: Ejecutar
result: notice
fields:
  - key: reason
    label: "Motivo"
    type: select
    required: true
    default: false_positive
    options:
      - "false_positive"
      - "used_in_tests"
      - "will_fix_later"
  - key: placeholder_id
    label: "Placeholder id"
    required: true
    placeholder: "abcd1234"
args:
  owner: "jaminsmoke"
  repo: "hibernation-harness"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
