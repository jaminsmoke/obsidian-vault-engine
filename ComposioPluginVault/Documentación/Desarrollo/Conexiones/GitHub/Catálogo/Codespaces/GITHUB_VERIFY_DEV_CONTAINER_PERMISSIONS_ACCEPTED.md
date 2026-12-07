---
tags:
  - composio
  - github-tool
slug: "GITHUB_VERIFY_DEV_CONTAINER_PERMISSIONS_ACCEPTED"
nombre: "Verificar permisos aceptados del dev container"
familia: "Codespaces"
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
  - "Verificar permisos aceptados del dev container"
---

# Verificar permisos aceptados del dev container

Tool `GITHUB_VERIFY_DEV_CONTAINER_PERMISSIONS_ACCEPTED` · lectura · Codespaces.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_VERIFY_DEV_CONTAINER_PERMISSIONS_ACCEPTED`
- **Familia**: Codespaces
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando el endpoint responda
- **Limitaciones**: Responde 500 `Internal Server Error` sin cuerpo en `/codespaces/permissions_check`, y lo hace igual en `obsidian-composio-tools` y en `PersonalBar`, con `.devcontainer/devcontainer.json` y con `devcontainer.json`: el fallo es del endpoint y no del repositorio ni de la ruta. No se puede obtener el `accepted` de esta comprobación con la conexión actual.

Comprueba si la cuenta ya aceptó los permisos que pide un dev container concreto antes de crear el codespace.

Sin ejemplo: el endpoint devuelve 500 en todos los intentos, sin datos con los que montar un bloque.
