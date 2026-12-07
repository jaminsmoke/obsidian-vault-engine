---
tags:
  - composio
  - github-tool
slug: "GITHUB_CHECK_IF_USER_IS_BLOCKED_BY_AUTHENTICATED_USER"
nombre: "Comprobar si has bloqueado a una cuenta"
familia: "Checks y estado"
tipo: "lectura"
bloque_recomendado:
  - value
bloque_compatible:
  - value
  - fields
  - button
  - actions
  - form
bloque_incompatible:
  - list
  - table
  - chart
  - timeline
estado: "parcial"
aliases:
  - "Comprobar si has bloqueado a una cuenta"
---

# Comprobar si has bloqueado a una cuenta

Tool `GITHUB_CHECK_IF_USER_IS_BLOCKED_BY_AUTHENTICATED_USER` · lectura · Checks y estado.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CHECK_IF_USER_IS_BLOCKED_BY_AUTHENTICATED_USER`
- **Familia**: Checks y estado
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `value` cuando la API devuelva un cuerpo con datos
- **Limitaciones**: La API responde 204 sin cuerpo y la tool devuelve `{}`: que no venga error significa que la cuenta no está bloqueada, pero sin campos no hay bloque que ejemplificar. Ojo con el nombre: el slug real es `..._AUTHENTICATED_USER`; `..._AUTH_USER` no existe en la conexión.

Sin ejemplo: la respuesta viene vacía (`{}`), así que no hay ningún campo real que mostrar.
