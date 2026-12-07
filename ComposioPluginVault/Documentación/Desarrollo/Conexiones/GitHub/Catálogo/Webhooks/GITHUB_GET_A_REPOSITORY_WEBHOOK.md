---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_A_REPOSITORY_WEBHOOK"
nombre: "Detalle de un webhook de repositorio"
familia: "Webhooks"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - fields
  - value
  - button
  - actions
  - form
bloque_incompatible:
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Detalle de un webhook de repositorio"
---

# Detalle de un webhook de repositorio

Tool `GITHUB_GET_A_REPOSITORY_WEBHOOK` · lectura · Webhooks.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_A_REPOSITORY_WEBHOOK`
- **Familia**: Webhooks
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con el estado y la última respuesta del webhook
- **Limitaciones**: El webhook real de `PersonalBar` es el 719668938, de tipo `Repository`, activo desde el 2 de diciembre de 2026 y con `last_response.status` en `unused` porque todavía no ha recibido ninguna entrega. El secreto llega enmascarado.

Lee un webhook concreto de un repositorio por su id, con su configuración y su última respuesta.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_GET_A_REPOSITORY_WEBHOOK
label: Detalle de un webhook de repositorio
refresh: manual
props:
  - path: id
    label: Id
  - path: name
    label: Nombre
  - path: active
    label: Activo
  - path: last_response.status
    label: Última respuesta
args:
  owner: jaminsmoke
  repo: PersonalBar
  hook_id: 719668938
```
