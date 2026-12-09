---
tags:
  - composio
  - herramientas
  - github
---

# GitHub

> [!summary] Usuario, repositorios, revisión, acciones y actividad
> Cada ficha es un ejemplo completo con una tool real de GitHub. La implementación de los bloques vive en [[Documentación/Desarrollo/Marcos/Marcos|Bloques]].

## Catálogo

- [[Documentación/Desarrollo/Conexiones/GitHub/Catálogo.base|Catálogo de tools]] — las 1.332 tools de GitHub, con tipo, familia y estado.
- Vistas: `Catálogo`, `Progreso`, `Completadas`, `Pendientes`, `Parciales`, `Sin integrar`, `Escritura`, `Lectura`, `Lectura pendiente` y `Por familia`.
- Los estados se cambian arrastrando tarjetas en `Progreso`; la nota actualiza su frontmatter.

### Estados

- **Completado**: tiene un ejemplo real en una ficha.
- **Parcial**: aparece en la documentación, pero aún no tiene ejemplo propio.
- **Sin integrar**: todavía no está en ninguna ficha.

### Bloques por ficha

Cada ficha completada declara tres propiedades de lista:

- `bloque_recomendado`: los tipos que usan los ejemplos principales.
- `bloque_compatible`: los tipos que pueden usarse con esa tool, incluidos los recomendados. `value`, `form`, `button` y `actions` son universales; los de colección dependen de la forma de la respuesta.
- `bloque_incompatible`: los tipos que no encajan; no llevan ejemplo.

Los ejemplos se ordenan primero por los bloques recomendados y después por un ejemplo compatible. Las fichas parciales quedan sin estas propiedades hasta que tengan un ejemplo propio.

Los formularios usan `select` para ramas, referencias, estados, tags y entornos. Las ramas se cargan con `optionsFrom` desde `GITHUB_LIST_BRANCHES`, los tags desde `GITHUB_LIST_REPOSITORY_TAGS` y los entornos desde `GITHUB_LIST_ENVIRONMENTS`, usando el `owner` y el `repo` actuales. Cada selector pide hasta 10 páginas de 100 elementos y se detiene en la primera página incompleta. Los campos libres (propietario, repositorio, rutas, búsquedas y cuerpos) siguen siendo texto.

## Herramientas

Las fichas están en `Catálogo/`, una carpeta por familia y una nota por tool. El catálogo y este índice quedan fuera para no mezclar tools con índices.

## Usuario

- [[GITHUB_GET_THE_AUTHENTICATED_USER|Perfil]] — `GITHUB_GET_THE_AUTHENTICATED_USER`: login, nombre, avatar, bio, `value`, inline y botones.

## Repositorios

- [[GITHUB_LIST_REPOSITORIES_FOR_THE_AUTHENTICATED_USER|Repositorios]] — `GITHUB_LIST_REPOSITORIES_FOR_THE_AUTHENTICATED_USER`: `list` con enlace y descripción.
- [[GITHUB_GET_A_REPOSITORY|Repositorio]] — `GITHUB_GET_A_REPOSITORY`, `GITHUB_LIST_REPOSITORY_ISSUES`, `GITHUB_CREATE_AN_ISSUE`: `fields`, `list` y escritura.
- [[GITHUB_LIST_REPOSITORY_ISSUES|Issues]] — `GITHUB_LIST_ISSUES_ASSIGNED_TO_THE_AUTHENTICATED_USER` y `GITHUB_LIST_REPOSITORY_ISSUES`: `list` y `table`.
- [[GITHUB_CREATE_AN_ISSUE|Crear issue]] — `GITHUB_CREATE_AN_ISSUE`: `button` con variables de nota y `form`.
- [[GITHUB_LIST_BRANCHES|Ramas]] — `GITHUB_LIST_BRANCHES`: `table` con SHA y protección.
- [[GITHUB_GET_A_BRANCH|Detalle de rama]] — `fields` con SHA y estado.
- [[GITHUB_GET_BRANCH_PROTECTION|Protección]] — `form` para checks, revisiones y restricciones.
- [[GITHUB_LIST_DEPLOYMENT_BRANCH_POLICIES|Políticas de despliegue]] — `table` con patrón y tipo.

## Revisión

- [[GITHUB_LIST_PULL_REQUESTS|Pull requests]] — `GITHUB_LIST_PULL_REQUESTS`: `table` con estado, autor y fecha.
- [[GITHUB_GET_A_PULL_REQUEST|Detalle de PR]] — `GITHUB_GET_A_PULL_REQUEST`: `fields` con estado, ramas y cambios.
- [[GITHUB_LIST_COMMITS_ON_A_PULL_REQUEST|Commits del PR]] — `GITHUB_LIST_COMMITS_ON_A_PULL_REQUEST`: `table` de commits.
- [[GITHUB_LIST_PULL_REQUESTS_FILES|Archivos del PR]] — `GITHUB_LIST_PULL_REQUESTS_FILES`: `table` con rutas y cambios.
- [[GITHUB_LIST_PULL_REQUESTS_ASSOCIATED_WITH_A_COMMIT|PRs de un commit]] — `GITHUB_LIST_PULL_REQUESTS_ASSOCIATED_WITH_A_COMMIT`: `table`.
- [[GITHUB_CHECK_IF_PULL_REQUEST_HAS_BEEN_MERGED|¿PR fusionado?]] — `GITHUB_CHECK_IF_PULL_REQUEST_HAS_BEEN_MERGED`: `value` booleano.
- [[GITHUB_CHECK_IF_PULL_REQUEST_MERGED|Estado de fusión]] — `GITHUB_CHECK_IF_PULL_REQUEST_MERGED`: `value` booleano.
- [[GITHUB_LIST_COMMITS|Commits]] — `GITHUB_LIST_COMMITS`: `table` con SHA corto, mensaje y fecha.
- [[GITHUB_COMPARE_TWO_COMMITS|Comparar commits]] — `fields` con estado y número de cambios.
- [[GITHUB_GET_A_TREE|Árbol del repositorio]] — `table` con rutas, tipos y tamaños.
- [[GITHUB_SEARCH_COMMITS|Buscar commits]] — `table` con mensaje, autor y enlace.
- [[GITHUB_CREATE_A_PULL_REQUEST|Crear pull request]] — `GITHUB_CREATE_A_PULL_REQUEST`: `form` de escritura.
- [[GITHUB_CREATE_A_REVIEW_FOR_A_PULL_REQUEST|Crear review]] — `GITHUB_CREATE_A_REVIEW_FOR_A_PULL_REQUEST`: `form` con evento y cuerpo.
- [[GITHUB_SUBMIT_A_REVIEW_FOR_A_PULL_REQUEST|Enviar review]] — `GITHUB_SUBMIT_A_REVIEW_FOR_A_PULL_REQUEST`: revisión pendiente con `review_id`.
- [[GITHUB_UPDATE_A_PULL_REQUEST|Actualizar PR]] — `GITHUB_UPDATE_A_PULL_REQUEST`: título, cuerpo, estado y rama base dinámica.
- [[GITHUB_MARK_PULL_REQUEST_READY_FOR_REVIEW|PR listo]] — `GITHUB_MARK_PULL_REQUEST_READY_FOR_REVIEW`: Node ID del PR.
- [[GITHUB_MERGE_A_PULL_REQUEST|Fusionar PR]] — `GITHUB_MERGE_A_PULL_REQUEST`: método de merge y confirmación.
- [[GITHUB_CREATE_AN_ISSUE_COMMENT|Comentario]] — `GITHUB_CREATE_AN_ISSUE_COMMENT`: `form` y `button` para comentar en issues y PRs.

## Acciones

- [[GITHUB_LIST_WORKFLOW_RUNS_FOR_A_REPOSITORY|Workflows]] — `GITHUB_LIST_WORKFLOW_RUNS_FOR_A_REPOSITORY`: `table` de ejecuciones.
- [[GITHUB_GET_THE_AUTHENTICATED_USER|Acciones de GitHub]] — ejemplo de `actions` en una fila.

## Actividad

- [[GITHUB_LIST_NOTIFICATIONS_FOR_THE_AUTHENTICATED_USER|Notificaciones]] — `GITHUB_LIST_NOTIFICATIONS_FOR_THE_AUTHENTICATED_USER`: `table` sin enlace web.
- [[GITHUB_SEARCH_REPOSITORIES|Repositorios]] — `list` fija y `form` de consulta.
- [[GITHUB_SEARCH_CODE|Código]] — búsqueda de código con `q` y `repo:`.
- [[GITHUB_SEARCH_USERS|Usuarios]] — búsqueda por login, seguidores o fecha de alta.
- [[GITHUB_SEARCH_TOPICS|Topics]] — búsqueda de temas con enlace a GitHub.
- [[GITHUB_SEARCH_LABELS|Etiquetas]] — búsqueda por `repository_id` y texto.
- [[GITHUB_SEARCH_GITHUB_GRAPHQL|GraphQL]] — formulario para issues, repos, usuarios y discusiones.
- [[GITHUB_LIST_RELEASES|Releases]] — `GITHUB_LIST_RELEASES`: `table` con etiqueta enlazada.
- [[GITHUB_GET_THE_LATEST_RELEASE|Última release]] — `fields` con etiqueta enlazada.
- [[GITHUB_GET_A_RELEASE|Detalle de release]] — `fields` con estado y fecha.
- [[GITHUB_LIST_REPOSITORY_TAGS|Tags]] — `table` con SHA corto.
- [[GITHUB_REPOS_CHECK_IMMUTABLE_RELEASES|Inmutabilidad]] — `value` booleano.

## Tools útiles

- `GITHUB_GET_THE_AUTHENTICATED_USER`
- `GITHUB_LIST_REPOSITORIES_FOR_THE_AUTHENTICATED_USER`
- `GITHUB_CREATE_AN_ISSUE` (escritura, requiere permiso y confirmación)

## Escritura

- [[Escritura]] — qué tools están documentadas, cuáles siguen y cuáles no se exponen por peligrosas.

## Conexión

Para usar las fichas, conecta tu cuenta de GitHub con el User ID que tengas activo en los ajustes del plugin.
