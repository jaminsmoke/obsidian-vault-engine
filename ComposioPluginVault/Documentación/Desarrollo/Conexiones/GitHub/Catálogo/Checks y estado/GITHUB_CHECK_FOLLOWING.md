---
tags:
  - composio
  - github-tool
slug: "GITHUB_CHECK_FOLLOWING"
nombre: "Comprobar si sigues a una cuenta"
familia: "Checks y estado"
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
  - "Comprobar si sigues a una cuenta"
---

# Comprobar si sigues a una cuenta

Tool `GITHUB_CHECK_FOLLOWING` · lectura · Checks y estado.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CHECK_FOLLOWING`
- **Familia**: Checks y estado
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos de la respuesta
- **Limitaciones**: La tool responde `is_following` con un mensaje ya redactado; si el código es 404, la cuenta autenticada no sigue a la indicada.

> [!note] Respuesta verificada
> La tool responde is_following con un mensaje ya redactado; si el código es 404, la cuenta autenticada no sigue a la indicada.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_CHECK_FOLLOWING
label: Comprobar si sigues a una cuenta
refresh: manual
props:
  - path: is_following
    label: "¿La sigues?"
  - path: message
    label: "Mensaje"
args:
  username: "jaminsmoke"
```
