---
tags:
  - composio
  - github-tool
slug: "GITHUB_REVIEW_ACCESS_WITH_PERSONAL_TOKEN"
nombre: "Revisar una solicitud de PAT"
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
  - "Revisar una solicitud de PAT"
---

# Revisar una solicitud de PAT

Tool `GITHUB_REVIEW_ACCESS_WITH_PERSONAL_TOKEN` · escritura · Apps y tokens.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REVIEW_ACCESS_WITH_PERSONAL_TOKEN`
- **Familia**: Apps y tokens
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el bloque pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: no hay solicitudes de PAT. La revisión la hace una **GitHub App** con permiso de administración de la organización; `pat_request_id` es el id de la solicitud.

Aprueba o deniega una solicitud de token de acceso personal fino.

> [!info] Autenticación
> Esta tool la usa un **GitHub App**, no el token OAuth del usuario: hay que firmar un JWT (RS256, `iss` = client ID, `exp` a menos de 10 minutos) y cambiarlo por un installation token. El plugin guarda un OAuth token, así que la llamada responde 401/403 hasta configurar credenciales de App.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_REVIEW_ACCESS_WITH_PERSONAL_TOKEN
label: Revisar una solicitud de PAT
description: Aprueba o deniega una solicitud de token de acceso personal fino.
submit: Enviar decisión
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: pat_request_id
    label: "ID de la solicitud"
    type: number
    required: true
    default: "123456"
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
    default: "Revisado desde Obsidian"
```

> [!warning] Escritura
> Aprobar concede al token el acceso solicitado a los recursos de la organización. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
