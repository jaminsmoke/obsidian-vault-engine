---
tags:
  - composio
  - github-tool
slug: "GITHUB_REVIEW_RESOURCE_REQUESTS_WITH_FINE_GRAINED_TOKENS"
nombre: "Revisar solicitudes de PAT en lote"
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
  - "Revisar solicitudes de PAT en lote"
---

# Revisar solicitudes de PAT en lote

Tool `GITHUB_REVIEW_RESOURCE_REQUESTS_WITH_FINE_GRAINED_TOKENS` · escritura · Apps y tokens.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REVIEW_RESOURCE_REQUESTS_WITH_FINE_GRAINED_TOKENS`
- **Familia**: Apps y tokens
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el bloque pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: no hay solicitudes. `pat_request_ids` es una lista y va en `args`; la respuesta confirma que se **aceptó a trámite**, no que ya esté aplicado.

Aprueba o deniega en bloque solicitudes de tokens finos.

> [!info] Autenticación
> Esta tool la usa un **GitHub App**, no el token OAuth del usuario: hay que firmar un JWT (RS256, `iss` = client ID, `exp` a menos de 10 minutos) y cambiarlo por un installation token. El plugin guarda un OAuth token, así que la llamada responde 401/403 hasta configurar credenciales de App.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_REVIEW_RESOURCE_REQUESTS_WITH_FINE_GRAINED_TOKENS
label: Revisar solicitudes de PAT en lote
description: Aprueba o deniega en bloque solicitudes de tokens finos.
submit: Enviar lote
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: action
    label: "Decisión"
    type: select
    options:
      - approve
      - deny
    required: true
    default: "deny"
  - key: reason
    label: "Motivo"
    type: textarea
args:
  pat_request_ids:
    - 123456
```

> [!warning] Escritura
> Afecta a varias solicitudes a la vez: una aprobación en lote abre muchos accesos de golpe. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
