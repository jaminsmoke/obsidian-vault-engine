---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_A_WEBHOOK_CONFIGURATION_FOR_A_REPOSITORY"
nombre: "Configuración de un webhook de repositorio"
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
  - "Configuración de un webhook de repositorio"
---

# Configuración de un webhook de repositorio

Tool `GITHUB_GET_A_WEBHOOK_CONFIGURATION_FOR_A_REPOSITORY` · lectura · Webhooks.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_A_WEBHOOK_CONFIGURATION_FOR_A_REPOSITORY`
- **Familia**: Webhooks
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con la URL y el tipo de contenido
- **Limitaciones**: Devuelve solo la configuración del webhook: URL, `content_type` (`form`), `insecure_ssl` (`0`) y el secreto enmascarado como `********`. La URL real apunta a un flujo de n8n con el repositorio en la query.

> [!note] Respuesta verificada
> Devuelve solo la configuración del webhook: URL, content_type (form), insecure_ssl (0) y el secreto enmascarado como ********.

Lee solo la configuración de entrega de un webhook de repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_GET_A_WEBHOOK_CONFIGURATION_FOR_A_REPOSITORY
label: Configuración de un webhook de repositorio
refresh: manual
props:
  - path: url
    label: URL
  - path: content_type
    label: Tipo de contenido
  - path: insecure_ssl
    label: SSL inseguro
args:
  owner: jaminsmoke
  repo: PersonalBar
  hook_id: 719668938
```
