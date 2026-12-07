---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_REPOSITORY_WEBHOOKS"
nombre: "Webhooks de un repositorio"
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
  - "Webhooks de un repositorio"
---

# Webhooks de un repositorio

Tool `GITHUB_LIST_REPOSITORY_WEBHOOKS` · lectura · Webhooks.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_REPOSITORY_WEBHOOKS`
- **Familia**: Webhooks
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos del webhook cuando hay uno
- **Limitaciones**: `PersonalBar` tiene un webhook real (id 719668938, eventos `issues`, `push` y `repository`) y `obsidian-composio-tools` devuelve `webhooks` vacío, así que el ejemplo usa `PersonalBar`. El secreto nunca se devuelve: llega enmascarado como `********`.

> [!note] Respuesta verificada
> PersonalBar tiene un webhook real (id 719668938, eventos issues, push y repository) y obsidian-composio-tools devuelve webhooks vacío, así que el ejemplo usa PersonalBar.

Lista los webhooks configurados en un repositorio con su URL, eventos y estado.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_LIST_REPOSITORY_WEBHOOKS
label: Webhooks del repositorio
refresh: manual
props:
  - path: webhooks[0].id
    label: Id
  - path: webhooks[0].config.url
    label: URL
  - path: webhooks[0].active
    label: Activo
args:
  owner: jaminsmoke
  repo: PersonalBar
```
