---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_STARGAZERS"
nombre: "List stargazers"
familia: "Notificaciones y social"
tipo: "lectura"
estado: "parcial"
aliases:
  - "Stargazers"
---

# Stargazers

Tool `GITHUB_LIST_STARGAZERS` · lectura · Notificaciones y social.

Parte de [[GitHub]].

## Ficha

- **Estado**: parcial, pendiente de una lista reproducible con datos
- **Limitación**: En el repositorio propio devuelve `{ "stargazers": [] }`, pero en repositorios públicos con estrellas como `microsoft/vscode`, `stablyai/orca` y `octocat/Hello-World` devuelve 404. El contador de estrellas de esos mismos repositorios sí funciona.
- **Alternativa**: Usa [[GITHUB_ACTIVITY_GET_STARGAZER_COUNT_FOR_REPO]] para el número y [[GITHUB_LIST_REPOSITORIES_STARRED_BY_THE_AUTHENTICATED_USER]] para los repositorios que has destacado.

## Pendiente

La tool existe y acepta `owner`, `repo`, `page` y `per_page`, pero no hay una respuesta pública con elementos que se pueda usar como ejemplo. Se deja sin bloque para no publicar una ficha que falle al abrirse.
