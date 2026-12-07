---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_A_TAG_PROTECTION_STATE_FOR_A_REPOSITORY"
nombre: "Proteger un patrón de tags"
familia: "Releases y tags"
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
  - "Proteger un patrón de tags"
---

# Proteger un patrón de tags

Tool `GITHUB_CREATE_A_TAG_PROTECTION_STATE_FOR_A_REPOSITORY` · escritura · Releases y tags.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_A_TAG_PROTECTION_STATE_FOR_A_REPOSITORY`
- **Familia**: Releases y tags
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y **el endpoint de protección de tags está retirado**. GitHub pide usar rulesets de repositorio con destino a tags; la llamada falla aunque se active la escritura.

Protegía un patrón de tags del repositorio frente a borrados y cambios.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_A_TAG_PROTECTION_STATE_FOR_A_REPOSITORY
label: Proteger un patrón de tags
description: Protegía un patrón de tags del repositorio frente a borrados y cambios.
submit: Proteger patrón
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
  - key: pattern
    label: "Patrón"
    required: true
    default: "v*"
```

> [!warning] Escritura
> El endpoint está retirado: no protege nada y devuelve error. Se documenta el contrato para no dejarlo sin ficha. No se ejecutó durante la documentación.
