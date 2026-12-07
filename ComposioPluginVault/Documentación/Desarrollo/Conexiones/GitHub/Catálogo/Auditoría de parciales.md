---
tags:
  - composio
  - github
  - auditoria
---

# Auditoría de parciales

Revisión de las fichas en estado `parcial`, hecha con llamadas reales contra la conexión actual, no solo releyendo el motivo anterior. También comprueba que cada ficha corresponde a una tool viva.

El reparto por causa vive en [[Límites del conector]] y el detalle de los 404 en [[Revisión de los 404]].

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
- **6** en la quinta, con un segundo repositorio temporal y recursos preparados con `gh`: protección de reviews, checks obligatorios, firma de commits, autolink y secretos de Actions y Dependabot.
- **3** en la sexta, con un tercer repositorio temporal: secreto de entorno, variable de entorno y deploy key, más una release con asset para comprobar que esas rutas responden con datos.
- **3** en la séptima: issue padre de un sub-issue (las dos variantes) y sugerencias de un issue, con un cuarto repositorio temporal de padre e hijo.
- **6** en la octava: comentario de gist (con un gist temporal y su comentario), secretos y variables de organización vistos desde un repositorio de la organización, anotaciones de una comprobación real, restricciones de acceso de una rama e invitación de empresa vacía.
- **3** en la novena: variable de repositorio, errores de CODEOWNERS y entrega de webhook, con un quinto repositorio temporal que además llevó ruleset (403: hace falta Pro en repositorios privados) y un despliegue real.
- **3** en la décima: reacciones de un comentario de commit y las dos variantes de «repositorio destacado», con un sexto repositorio temporal y un destacado real sobre `PersonalBar`. Se comprobó también que las migraciones de cuenta personal no se pueden crear: `POST /user/migrations` da 403.
- **14** en la undécima, con un barrido de las 275 parciales de lectura ejecutadas con los argumentos de su esquema: cinco informes de facturación, secretos y variables de organización desde un repositorio de la organización, y siete tools de equipos (creado un equipo real para ello).
- **1** en la duodécima: acciones permitidas de un repositorio, tras limitar el repositorio de prueba a acciones seleccionadas.
- **4** en la decimotercera, cambiando el recurso: presupuesto real por su UUID, aviso de seguridad de repositorio recién creado, lista vacía de comentarios del aviso y evaluación de reglas de un push en un repositorio público con ruleset.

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

Las cifras suman 257.

## Prueba con repositorio temporal

Se creó un repositorio de prueba, se hizo público para poder usar rulesets y se generaron un tag `v1.0.0`, una release y un ruleset `proteccion-main` (id `28924689`, versión `61424275`).

Lo que desbloqueó:

- `GITHUB_GET_A_REPOSITORY_RULESET`, `GITHUB_REPOS_GET_REPO_RULESET_HISTORY` y `GITHUB_REPOS_GET_REPO_RULESET_VERSION` pasan a completado con respuestas reales.
- `GITHUB_GET_A_REPOSITORY_RULESET` y su historial fallaban solo porque el id `1` no existía; el id correcto se saca de `GITHUB_LIST_REPOSITORY_RULESETS`.
- `GITHUB_REPOS_GET_REPO_RULESET_VERSION` necesita el `version_id` del historial (`61424275`), no un `1` inventado.
- La creación de rulesets en un repositorio privado sin plan responde 403 «Upgrade to GitHub Pro or make this repository public».
- La protección clásica de rama no se pudo activar ni en un repositorio propio: 403 «You may not have admin access». `GITHUB_GET_PULL_REQUEST_REVIEW_PROTECTION` sigue en parcial por eso, no por falta de datos.
- `/tags/protection` responde 404 incluso en un repositorio público nuevo con tag: el endpoint está retirado de verdad.

Segunda ronda, ya con `delete_repo` concedido a `gh`:

- Repositorio público nuevo con **protección clásica de rama** (`ci/test` como check obligatorio, un revisor requerido, `enforce_admins`), un **autolink** `TICKET-` y un **secreto `TEST`** en Actions y en Dependabot.
- Eso desbloquea seis lecturas que solo fallaban por no existir el recurso: reviews obligatorias, checks de estado, firma de commits, autolink y los dos secretos.
- Los dos repositorios de prueba se borraron al terminar y se comprobó que la API ya no los resuelve.

Tercera ronda: repositorio privado con un entorno `produccion`, un secreto y una variable de entorno, una deploy key, una release `v1.0.0` con asset y una prueba de despliegue.

- Pasan a completado el secreto de entorno, la variable de entorno (que sí devuelve su valor) y la deploy key.
- La release con asset respondió con `digest` y `browser_download_url`, pero `GITHUB_GET_A_RELEASE_ASSET` ya estaba en completado.
- El despliegue no se pudo crear: el `POST /deployments` devolvió error y `GITHUB_LIST_DEPLOYMENTS` ya estaba verificado con lista vacía, así que no cambia nada.

## Reparto de las 262

Para no ir a ciegas se ejecutaron **las 275 parciales de lectura con los argumentos obligatorios que pide su esquema**, y se clasificó la respuesta real de cada una:

| Causa | Fichas |
| --- | ---: |
| Recurso inexistente o endpoint retirado (404) | 105 |
| Scopes de organización (`admin:org`, fine-grained) | 74 |
| Copilot: sin suscripción, sin Spaces o métricas desactivadas | 17 |
| Paquetes (`read:packages`) | 13 |
| JWT de GitHub App | 10 |
| GitHub Advanced Security no habilitado | 10 |
| Migraciones (no se pueden crear en cuenta personal) | 6 |
| Classroom (cerrado en agosto de 2026) | 6 |
| Otros (402 de pago, 409 de estado, 422 de función, 400 de argumento) | 21 |

De las 275 ejecutadas, 14 respondieron con datos o lista vacía verificada y pasaron a completado. Las demás siguen parciales con el motivo ya concreto.

## Los 145 de 404, separados

No todos los 404 son lo mismo. Repartidos por lo que haría falta para que respondieran:

| Grupo | Fichas | Qué son | ¿Se puede hacer? |
| --- | ---: | --- | --- |
| A. Endpoints retirados | 18 | Projects clásicos (9), discusiones de equipo (5), archivos grandes, protección de tags por patrón y permisos fine-grained retirados (4) | No: GitHub ya no los sirve |
| B. Plan o producto que no hay | 44 | Runners alojados (8), Codespaces (10), Copilot (10), Enterprise/API insights (9), GHAS (6), migraciones (1) | No sin contratar el producto |
| C. Scopes de organización | 12 | Roles, custom properties, instalaciones, rulesets de organización, tokens y webhooks | Sí, con una app OAuth propia |
| D. Recurso que no existe | 71 | Agentes y automatizaciones (12), atestaciones (5), campañas (1), secretos, claves y códigos propios (6), y 47 con un id concreto que la cuenta no tiene (equipos, proyectos, codespaces, reglas…) | Sí, en teoría: habría que crear el recurso real, y varios dependen de productos que no hay |

En la práctica, de los 71 del grupo D solo son creables con lo que tenemos los que dependen de repositorios y equipos; el resto vuelve a caer en el grupo B o A.

## Segunda pasada: 402, 409 y 422

- **402 (4)**: límites de retención y almacenamiento de caché de Actions. GitHub exige un método de pago; no es un problema de permisos. Se quedan parciales.
- **409 (2)**: acciones permitidas del repositorio y releases inmutables de la organización. El primero **pasa a completado** limitando un repositorio de prueba a acciones seleccionadas: devuelve 200. El segundo sigue en 409 porque la marca se aplica a nivel de organización y el conector no tiene `admin:org`.
- **422 (4)**: dos son tareas de agente inexistentes (función sin datos) y dos se resolvieron apuntando a un repositorio de la organización en la tanda anterior.

## Los 403

78 de las 262 fallan con 403. Con `gh` y los scopes ampliados, los mismos endpoints responden 200: `actions/permissions`, `runners`, `secrets`, `variables`, `cache/usage`, `permissions/workflow`, `runners/downloads`, `copilot/billing`, `code-security/configurations`, `interaction-limits`, `installations`, `packages`, y toda la familia de equipos y facturación. Los webhooks de organización piden además `admin:org_hook`, y el conector tampoco pide `read:org`.

## Por qué no se pueden añadir scopes

La conexión de GitHub es una app OAuth **gestionada por Composio** (`is_composio_managed: true`, `managed_app_id: ma_-ZW-azT13zAd`) y sus scopes están fijados en el servidor de Composio: `repo, user, gist, notifications, project, workflow, codespace`. El toolkit solo ofrece `OAUTH2`, sin alternativa de token propio, así que ni `admin:org` ni `read:packages` ni `delete_repo` se pueden añadir desde aquí. Para cubrir esos grupos haría falta una app OAuth propia y una configuración de autenticación personalizada en Composio: el toolkit admite `client_id`, `client_secret` y un campo `scopes` libre.

**Comprobación del diagnóstico.** Ampliando el token de `gh` con `admin:org` y `read:packages`, los mismos endpoints que el conector devuelve en 403 responden 200: `orgs/SiberIA-Solutions/actions/permissions` → `enabled_repositories: all`, `allowed_actions: all`; runners `0`; secretos `0`; asientos de Copilot `0`; paquetes `1`. La cuenta puede, el conector no. Los webhooks de organización necesitan además `admin:org_hook`, un tercer scope. El conector tampoco pide `read:org`, así que las consultas GraphQL de organización fallan aunque `gh` sí las resuelva.

## El techo de los 403 de organización

La cuenta **es administradora** de `SiberIA-Solutions` (`role: admin`, `state: active`), pero ni el token de Composio ni el de `gh` piden el scope `admin:org`: los endpoints de políticas de Actions, runners, secretos y webhooks de organización responden 403. La conexión de GitHub de Composio solicita `codespace, gist, notifications, project, repo, user, workflow`, sin `admin:org` ni `read:packages`, así que ese grupo de fichas no se puede desbloquear reautorizando la cuenta: haría falta cambiar los scopes que la propia app de Composio pide.

## Correcciones de motivo

- `GITHUB_LIST_STARGAZERS` y `GITHUB_LIST_WATCHERS`: con repositorios ajenos la tool construye `/repositories/{id}/stargazers` y `/subscribers`, rutas que no existen; por eso daban 404 incluso con repositorios públicos grandes. Funcionan con repositorios de la cuenta.
- `GITHUB_GET_LARGE_FILES` y `GITHUB_DELETE_A_TAG_PROTECTION_STATE_FOR_A_REPOSITORY` estaban sin motivo escrito; ahora lo llevan y apuntan a la API que las sustituye.
- `GITHUB_CHECK_IF_USER_IS_BLOCKED_BY_AUTHENTICATED_USER`: un cuerpo vacío es la respuesta correcta (204 = no bloqueado), no un fallo.
