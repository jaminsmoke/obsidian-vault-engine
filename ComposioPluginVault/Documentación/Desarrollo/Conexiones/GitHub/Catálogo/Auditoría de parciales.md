---
tags:
  - composio
  - github
  - auditoria
---

# Auditoría de parciales

Revisión de las fichas en estado `parcial`, hecha con llamadas reales contra la conexión actual, no solo releyendo el motivo anterior. También comprueba que cada ficha corresponde a una tool viva.

## Criterio de estado

- `completado`: la tool responde y la respuesta está verificada, **aunque venga vacía**. La ficha lo dice expresamente y trae un bloque que funciona.
- `parcial`: la tool no da una respuesta reproducible con las credenciales actuales, o su esquema llega vacío. La ficha lleva el motivo concreto y qué haría falta para desbloquearla.
- `sin integrar`: tool del catálogo sin ficha. **Ahora son 0**: 1.332 tools y 1.332 fichas, emparejadas una a una.

## Emparejamiento con el catálogo

`client.listTools()` devuelve 1.332 tools y el catálogo tiene 1.332 fichas con el mismo conjunto de slugs. Siete fichas de Pull requests llevaban un nombre legible en el campo `slug` y no emparejaban con ninguna tool; se corrigieron sus slugs y el `Tool` del cuerpo.

## Promociones

- **14** en la primera pasada, con respuesta vacía verificada.
- **3** en la segunda: pilas de pull requests, límite de PRs abiertos y excepciones al límite.
- **13** en la tercera, todas listas vacías con respuesta 200: secretos y variables de agente, automatizaciones, tareas de agente (cuenta y repositorio), contextos de checks, equipos de organización y de repositorio, equipos propios, miembros públicos y bloqueados (organización y cuenta).
- **3** en la cuarta, con un repositorio temporal: ruleset por id, su historial y una versión concreta.

## Parciales por causa principal

Cada ficha puede citar varios códigos; aquí cuenta el primero que explica el bloqueo.

| Causa principal | Fichas | Qué haría falta |
| --- | --- | --- |
| 404 de recurso o función inexistente | 175 | Copilot, Spaces, runners alojados, campañas, secretos o recursos que la cuenta no tiene |
| 403 de permiso | 77 | Administración del repositorio, `admin:org` o scopes que el token no incluye |
| Otras (422, respuestas raras, casos concretos) | 30 | El motivo escrito en cada ficha |
| `admin:org` explícito | 6 | Administración de la organización |
| 402 de facturación | 4 | Método de pago para consultar límites de caché |
| 422 de validación | 4 | Argumentos que la API rechaza tal cual llegan |
| Endpoint retirado | 2 | Sustituir por rulesets o la API de Git; son fichas informativas |
| Credenciales de GitHub App | 1 | JWT o installation token |
| `read:packages` | 1 | Scope de paquetes |

Las cifras suman 300.

## Prueba con repositorio temporal

Se creó un repositorio de prueba, se hizo público para poder usar rulesets y se generaron un tag `v1.0.0`, una release y un ruleset `proteccion-main` (id `28924689`, versión `61424275`).

Lo que desbloqueó:

- `GITHUB_GET_A_REPOSITORY_RULESET`, `GITHUB_REPOS_GET_REPO_RULESET_HISTORY` y `GITHUB_REPOS_GET_REPO_RULESET_VERSION` pasan a completado con respuestas reales.
- `GITHUB_GET_A_REPOSITORY_RULESET` y su historial fallaban solo porque el id `1` no existía; el id correcto se saca de `GITHUB_LIST_REPOSITORY_RULESETS`.
- `GITHUB_REPOS_GET_REPO_RULESET_VERSION` necesita el `version_id` del historial (`61424275`), no un `1` inventado.
- La creación de rulesets en un repositorio privado sin plan responde 403 «Upgrade to GitHub Pro or make this repository public».
- La protección clásica de rama no se pudo activar ni en un repositorio propio: 403 «You may not have admin access». `GITHUB_GET_PULL_REQUEST_REVIEW_PROTECTION` sigue en parcial por eso, no por falta de datos.
- `/tags/protection` responde 404 incluso en un repositorio público nuevo con tag: el endpoint está retirado de verdad.

Pendiente: el borrado del repositorio. El token del plugin no tiene `delete_repo` y `gh` tampoco, así que hay que borrarlo a mano o refrescar el scope. Se dejó de nuevo en privado mientras tanto.

## Correcciones de motivo

- `GITHUB_LIST_STARGAZERS` y `GITHUB_LIST_WATCHERS`: con repositorios ajenos la tool construye `/repositories/{id}/stargazers` y `/subscribers`, rutas que no existen; por eso daban 404 incluso con repositorios públicos grandes. Funcionan con repositorios de la cuenta.
- `GITHUB_GET_LARGE_FILES` y `GITHUB_DELETE_A_TAG_PROTECTION_STATE_FOR_A_REPOSITORY` estaban sin motivo escrito; ahora lo llevan y apuntan a la API que las sustituye.
- `GITHUB_CHECK_IF_USER_IS_BLOCKED_BY_AUTHENTICATED_USER`: un cuerpo vacío es la respuesta correcta (204 = no bloqueado), no un fallo.
