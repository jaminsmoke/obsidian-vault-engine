---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_RESOURCE_ACCESS_WITH_TOKENS"
nombre: "Revocar el acceso de varios PAT"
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
  - "Revocar el acceso de varios PAT"
---

# Revocar el acceso de varios PAT

Tool `GITHUB_UPDATE_RESOURCE_ACCESS_WITH_TOKENS` · escritura · Apps y tokens.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_RESOURCE_ACCESS_WITH_TOKENS`
- **Familia**: Apps y tokens
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el bloque pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: no hay PAT asociados. Solo admite `action: revoke`; `pat_ids` es una lista y va en `args`. Lo ejecuta una GitHub App con administración de la organización.

Revoca el acceso de varios tokens finos a los recursos de la organización.

> [!info] Autenticación
> Esta tool la usa un **GitHub App**, no el token OAuth del usuario: hay que firmar un JWT (RS256, `iss` = client ID, `exp` a menos de 10 minutos) y cambiarlo por un installation token. El plugin guarda un OAuth token, así que la llamada responde 401/403 hasta configurar credenciales de App.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_UPDATE_RESOURCE_ACCESS_WITH_TOKENS
label: Revocar el acceso de varios PAT
description: Revoca el acceso de varios tokens finos a los recursos de la organización.
submit: Revocar accesos
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: action
    label: "Acción"
    type: select
    options:
      - revoke
    required: true
    default: "revoke"
args:
  pat_ids:
    - 123456
```

> [!danger] Escritura destructiva
> Los tokens indicados pierden el acceso a la organización sin aviso a su dueño. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
