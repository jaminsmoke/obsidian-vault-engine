---
tags:
  - composio
  - herramientas
  - github
---

# GitHub

> [!summary] Usuario, repositorios, revisión, acciones y actividad
> Cada ficha es un ejemplo completo con una tool real de GitHub. La implementación de los bloques vive en [[Bloques]].

## Catálogo

- [[Catálogo.base|Catálogo de tools]] — las 1.332 tools de GitHub, con tipo, familia y estado.
- Vistas: `Catálogo`, `Progreso`, `Completadas`, `Pendientes`, `Parciales`, `Sin integrar`, `Escritura`, `Lectura` y `Por familia`.
- Los estados se cambian arrastrando tarjetas en `Progreso`; la nota actualiza su frontmatter.

### Estados

- **Completado**: tiene un ejemplo real en una ficha.
- **Parcial**: aparece en la documentación, pero aún no tiene ejemplo propio.
- **Sin integrar**: todavía no está en ninguna ficha.

## Herramientas

Las fichas están en `Herramientas/`, organizadas por familia. El catálogo y esta ficha quedan fuera para no mezclar tools con índices.

## Usuario

- [[Perfil]] — `GITHUB_GET_THE_AUTHENTICATED_USER`: login, nombre, avatar, bio, `value`, inline y botones.

## Repositorios

- [[Repositorios]] — `GITHUB_LIST_REPOSITORIES_FOR_THE_AUTHENTICATED_USER`: `list` con enlace y descripción.
- [[Repositorio]] — `GITHUB_GET_A_REPOSITORY`, `GITHUB_LIST_REPOSITORY_ISSUES`, `GITHUB_CREATE_AN_ISSUE`: `fields`, `list` y escritura.
- [[Issues]] — `GITHUB_LIST_ISSUES_ASSIGNED_TO_THE_AUTHENTICATED_USER` y `GITHUB_LIST_REPOSITORY_ISSUES`: `list` y `table`.
- [[Crear issue]] — `GITHUB_CREATE_AN_ISSUE`: `button` con variables de nota y `form`.
- [[Ramas]] — `GITHUB_LIST_BRANCHES`: `table` con SHA y protección.

## Revisión

- [[Pull requests]] — `GITHUB_LIST_PULL_REQUESTS`: `table` con estado, autor y fecha.
- [[Commits]] — `GITHUB_LIST_COMMITS`: `table` con SHA corto, mensaje y fecha.
- [[Crear pull request]] — `GITHUB_CREATE_A_PULL_REQUEST`: `form` de escritura.
- [[Comentario]] — `GITHUB_CREATE_AN_ISSUE_COMMENT`: `form` y `button` para comentar en issues y PRs.

## Acciones

- [[Workflows]] — `GITHUB_LIST_WORKFLOW_RUNS_FOR_A_REPOSITORY`: `table` de ejecuciones.
- [[Acciones de GitHub]] — varias tools de lectura: `actions` en una fila.

## Actividad

- [[Notificaciones]] — `GITHUB_LIST_NOTIFICATIONS_FOR_THE_AUTHENTICATED_USER`: `table` sin enlace web.
- [[Búsqueda]] — `GITHUB_SEARCH_REPOSITORIES`: `list` fija y `form` de consulta.
- [[Releases]] — `GITHUB_LIST_RELEASES`: `table` con etiqueta enlazada.

## Tools útiles

- `GITHUB_GET_THE_AUTHENTICATED_USER`
- `GITHUB_LIST_REPOSITORIES_FOR_THE_AUTHENTICATED_USER`
- `GITHUB_CREATE_AN_ISSUE` (escritura, requiere permiso y confirmación)

## Escritura

- [[Escritura]] — qué tools están documentadas, cuáles siguen y cuáles no se exponen por peligrosas.

## Conexión

La cuenta está conectada como `jaminsmoke` con el user ID `jorgemd`.