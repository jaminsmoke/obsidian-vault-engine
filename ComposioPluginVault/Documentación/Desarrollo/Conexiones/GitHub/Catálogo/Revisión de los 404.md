---
tags:
  - composio
  - github
aliases:
  - "Revisión de los 404"
---

# Revisión de los 404

Las fichas que responden 404, separadas por lo que les falta. Complementa a [[Límites del conector]] y a [[Auditoría de parciales]].

| Grupo | Fichas | Significado |
| --- | ---: | --- |
| A. Endpoints retirados | 20 | GitHub ya no los sirve |
| B. Plan o producto ausente | 3 | No hay forma sin contratar |
| C. Scopes de organización | 0 | Se abren con la app OAuth propia |
| D. Recurso inexistente | 53 | Depende de datos que la cuenta no tiene |

## Uno a uno

| Ficha | Qué le falta | Veredicto |
| --- | --- | --- |
| [[GITHUB_API_INSIGHTS_GET_TIME_STATS_BY_USER]] | endpoints retirados por GitHub, no falta de permisos. | No: recurso que la cuenta no tiene |
| [[GITHUB_CHECK_TEAM_PERMISSIONS_FOR_A_PROJECT]] | 404 con `project_id` de nodo y exige un entero; con `1` devuelve 404. El endpoint es de Projects clásicos, ret | No: endpoint retirado |
| [[GITHUB_DELETE_A_TAG_PROTECTION_STATE_FOR_A_REPOSITORY]] | hoy se gestionan con rulesets sobre `refs/tags` y esta tool devuelve 404. | No: endpoint retirado |
| [[GITHUB_GET_A_PROJECT_CARD]] | las tarjetas son de Projects clásicos, retirados. | No: endpoint retirado |
| [[GITHUB_GET_A_PROJECT_COLUMN]] | columnas de Projects clásicos, retirados. | No: endpoint retirado |
| [[GITHUB_GET_DISCUSSION]] | «The team discussions endpoint used by this action has been retired. Use GitHub Discussions instead». Con `Sib | No: endpoint retirado |
| [[GITHUB_GET_DISCUSSION_COMMENT]] | «The team discussions endpoint used by this action has been retired. Use GitHub Discussions instead». Con `Sib | No: endpoint retirado |
| [[GITHUB_GET_LARGE_FILES]] | la tool apunta a una ruta retirada y devuelve 404. GitHub solo expone esa información a través de la API de Gi | No: endpoint retirado |
| [[GITHUB_GET_PROJECT_PERMISSION_FOR_A_USER]] | 404 con el `project_id` del nodo (exige entero) y con `project_id=12`; endpoint de Projects clásicos. | No: endpoint retirado |
| [[GITHUB_LIST_DISCUSSIONS]] | «The team discussions endpoint used by this action has been retired. Use GitHub Discussions instead». Con `Sib | No: endpoint retirado |
| [[GITHUB_LIST_DISCUSSION_COMMENTS]] | «The team discussions endpoint used by this action has been retired. Use GitHub Discussions instead». Con `Sib | No: endpoint retirado |
| [[GITHUB_LIST_ORG_FINE_GRAINED_PERMISSIONS]] | Este endpoint de permisos fine-grained fue retirado por GitHub; devuelve 404. | No: recurso que la cuenta no tiene |
| [[GITHUB_LIST_PROJECT_CARDS]] | Projects clásicos retirados. | No: endpoint retirado |
| [[GITHUB_LIST_PROJECT_COLLABORATORS]] | 404 con el mensaje explícito de que la API de Projects clásicos está retirada desde el 1 de abril; `project_id | No: endpoint retirado |
| [[GITHUB_LIST_PROJECT_COLUMNS]] | endpoint de columnas de Projects clásicos. | No: endpoint retirado |
| [[GITHUB_LIST_REACTIONS_FOR_A_TEAM_DISCUSSION_COMMENT]] | sin discusiones de equipo en la organización no hay comentarios que consultar. | No: endpoint retirado |
| [[GITHUB_LIST_REPOSITORY_PROJECTS]] | los proyectos de repositorio eran clásicos y están retirados. | No: recurso que la cuenta no tiene |
| [[GITHUB_LIST_TAG_PROTECTION_STATES_FOR_A_REPOSITORY]] | `/tags/protection` sigue respondiendo 404, así que la ruta está retirada y no depende de que falten datos. | No: endpoint retirado |
| [[GITHUB_LIST_TEAM_PROJECTS]] | Projects clásicos retirados y el equipo no existe. | No: endpoint retirado |
| [[GITHUB_ORGS_LIST_ISSUE_FIELDS]] | 404 `Not Found` en `/orgs/SiberIA-Solutions/issue-fields` y en `ComposioHQ`. La API de issue fields está en vi | No: API no pública |
| [[GITHUB_CODE_QUALITY_GET_FINDING]] | La API de code quality devolvió 404 en el repositorio de prueba y 403 en un repositorio público; requiere que  | No: producto o plan ausente |
| [[GITHUB_CODE_QUALITY_GET_SETUP]] | La API de code quality devolvió 404 en el repositorio de prueba; requiere que la función esté habilitada y per | No: producto o plan ausente |
| [[GITHUB_CODE_QUALITY_LIST_FINDINGS_FOR_REPO]] | La API de code quality devolvió 404 en el repositorio de prueba y 403 en un repositorio público; requiere que  | No: producto o plan ausente |
| [[GITHUB_ACTIONS_GET_CONCURRENCY_GROUP_FOR_REPOSITORY]] | la API solo expone los grupos de concurrencia que tienen una ejecución en curso o en cola, y ninguna de las do | No: recurso que la cuenta no tiene |
| [[GITHUB_ACTIONS_GET_ORG_ACTIONS_POLICY]] | la organización no tiene políticas de Actions que consultar. | No: recurso que la cuenta no tiene |
| [[GITHUB_ACTIONS_GET_REPO_ACTIONS_POLICY]] | el repositorio no tiene políticas de Actions definidas. | No: recurso que la cuenta no tiene |
| [[GITHUB_AGENTS_GET_ORG_VARIABLE]] | la organización no tiene variables de agente. | No: agentes sin datos en la cuenta |
| [[GITHUB_AGENTS_GET_REPO_SECRET]] | no hay ningún secreto de agente con ese nombre. Además, el valor nunca se devuelve, solo los metadatos (`name` | No: agentes sin datos en la cuenta |
| [[GITHUB_AGENTS_GET_REPO_VARIABLE]] | el repositorio no tiene variables de agente. | No: agentes sin datos en la cuenta |
| [[GITHUB_AGENTS_LIST_ORG_VARIABLES]] | las variables de agente no están disponibles en esta organización. | No: agentes sin datos en la cuenta |
| [[GITHUB_AGENTS_LIST_SELECTED_REPOS_FOR_ORG_VARIABLE]] | las variables de agente no están disponibles en esta organización. | No: agentes sin datos en la cuenta |
| [[GITHUB_AGENT_AUTOMATIONS_GET_AUTOMATION_REVISION]] | la cuenta no tiene ninguna automatización de agente en `obsidian-composio-tools`, así que el id 1 no existe. | No: agentes sin datos en la cuenta |
| [[GITHUB_AGENT_AUTOMATIONS_GET_REPO_AUTOMATION]] | la cuenta no tiene ninguna automatización de agente en `obsidian-composio-tools`, así que el id 1 no existe. | No: agentes sin datos en la cuenta |
| [[GITHUB_AGENT_AUTOMATIONS_LIST_AUTOMATION_REVISIONS]] | la cuenta no tiene ninguna automatización de agente en `obsidian-composio-tools`, así que el id 1 no existe. | No: agentes sin datos en la cuenta |
| [[GITHUB_AGENT_AUTOMATIONS_LIST_REPO_AUTOMATIONS]] | la cuenta no tiene ninguna automatización de agente en `obsidian-composio-tools`, así que el id 1 no existe. | No: agentes sin datos en la cuenta |
| [[GITHUB_AGENT_AUTOMATIONS_LIST_REPO_AUTOMATION_TASKS]] | la automatización 1 no existe en el repositorio. | No: agentes sin datos en la cuenta |
| [[GITHUB_AGENT_AUTOS_LIST_AVAIL_REPO_AUTO_TOOLS]] | el endpoint solo responde cuando el repositorio tiene automatizaciones de agente habilitadas. | No: agentes sin datos en la cuenta |
| [[GITHUB_AGENT_AUTOS_LIST_AVAIL_REPO_AUTO_TRIGGERS]] | sin automatizaciones habilitadas no hay catálogo que leer. | No: agentes sin datos en la cuenta |
| [[GITHUB_AGENT_MERGE_GET_AGENT_MERGE_ENROLLMENT]] | el pull request 1 no existe en `obsidian-composio-tools`, así que no hay inscripción que consultar. | No: recurso que la cuenta no tiene |
| [[GITHUB_API_INSIGHTS_GET_USER_STATS]] | 404 `Not Found` en `/orgs/SiberIA-Solutions/api-insights/user-stats`. La ruta existe en la documentación antig | No: recurso que la cuenta no tiene |
| [[GITHUB_CAMPAIGNS_GET_CAMPAIGN_SUMMARY]] | no existe ninguna campaña en `SiberIA-Solutions`, así que no hay resumen que leer. Requiere ser propietario o  | No: recurso que la cuenta no tiene |
| [[GITHUB_CHECK_TOKEN]] | hace falta un par real de una OAuth app para validarlo. | Sí, cuando exista la app OAuth propia |
| [[GITHUB_COPILOT_LIST_COPILOT_CODING_AGENT_SEL_REPOS_FOR_ORG]] | la organización no tiene el agente de código habilitado. | No: agentes sin datos en la cuenta |
| [[GITHUB_COPILOT_SPACES_GET_FOR_USER]] | `jaminsmoke` no tiene ningún Space con ese número. | No: recurso que la cuenta no tiene |
| [[GITHUB_COPILOT_SPACES_GET_RESOURCE_FOR_USER]] | el Space 1 no existe en la cuenta. | No: recurso que la cuenta no tiene |
| [[GITHUB_COPILOT_SPACES_LIST_COLLABORATORS_FOR_USER]] | el Space 1 no existe en la cuenta. | No: recurso que la cuenta no tiene |
| [[GITHUB_COPILOT_SPACES_LIST_RESOURCES_FOR_USER]] | el Space 1 no existe en la cuenta. | No: recurso que la cuenta no tiene |
| [[GITHUB_GET_A_WEBHOOK_CONFIGURATION_FOR_AN_ORGANIZATION]] | Responde 404 en `/orgs/SiberIA-Solutions/hooks/1/config`; sin webhooks de organización accesibles no hay confi | Sí, con `admin:org_hook` |
| [[GITHUB_GET_A_WEBHOOK_DELIVERY_FOR_AN_ORGANIZATION_WEBHOOK]] | no hay webhooks de organización accesibles ni entregas que consultar. | Sí, con `admin:org_hook` |
| [[GITHUB_GET_CUSTOM_DEPLOYMENT_PROTECTION_RULE]] | sin apps de protección instaladas no existe ninguna regla personalizada que consultar. | No: recurso que la cuenta no tiene |
| [[GITHUB_GET_GITHUB_PAGES_BUILD]] | los builds legacy de Pages no publican `id`, así que no hay id con el que consultar un build concreto. | No: builds legacy retirados |
| [[GITHUB_GET_REPOS_ATTESTATIONS]] | el repositorio no publica atestaciones de procedencia y el endpoint solo responde con artefactos atestados. | No: sin procedencia publicada |
| [[GITHUB_ISSUES_GET_ISSUE_ARTIFACT]] | en un issue normal la ruta devuelve 404. | No: recurso que la cuenta no tiene |
| [[GITHUB_LIST_ACCESSIBLE_REPOSITORIES]] | Requiere el `installation_id` de una GitHub App instalada; la cuenta no tiene esa instalación y devolvió 404. | No: recurso que la cuenta no tiene |
| [[GITHUB_LIST_ATTESTATION_REPOSITORIES]] | el listado solo existe para organizaciones con atestaciones y permiso sobre ellas, y `SiberIA-Solutions` no la | No: sin procedencia publicada |
| [[GITHUB_LIST_AUTHENTICATED_USER_SSH_KEYS]] | `gist, project, read:org, repo, workflow`). La lista pública por usuario sí funciona. | No: permiso de cuenta del token |
| [[GITHUB_LIST_ISSUE_TYPES]] | `Not Found` para `ComposioHQ` y `SiberIA-Solutions`. La consulta GraphQL de tipos de issue de una organización | No: recurso que la cuenta no tiene |
| [[GITHUB_LIST_REACTIONS_FOR_A_TEAM_DISCUSSION]] | `SiberIA-Solutions` no tiene equipos con discusiones, así que no hay `team_slug`/`discussion_number` que consu | No: recurso que la cuenta no tiene |
| [[GITHUB_LIST_REPO_ACCESS_BY_TOKEN]] | 1` responde 404 en `/orgs/SiberIA-Solutions/personal-access-token-requests/1/repositories`: la organización no | No: recurso que la cuenta no tiene |
| [[GITHUB_LIST_TEAMS_THAT_ARE_ASSIGNED_TO_AN_ORGANIZATION_ROLE]] | no existe el rol 1 en la organización y tampoco hay equipos a los que asignarlo. | No: recurso que la cuenta no tiene |
| [[GITHUB_LIST_TOKEN_ACCESS_REPOSITORIES]] | 1` responde 404 en `/orgs/SiberIA-Solutions/personal-access-tokens/1/repositories`: la organización no tiene t | No: recurso que la cuenta no tiene |
| [[GITHUB_ORGS_LIST_ARTIFACT_DEPLOYMENT_RECORDS]] | …`: `SiberIA-Solutions` no tiene artefactos registrados en su metadata de organización. Haría falta un digest  | No: recurso que la cuenta no tiene |
| [[GITHUB_ORGS_LIST_ARTIFACT_STORAGE_RECORDS]] | la organización no tiene registros de almacenamiento para ese digest. | No: recurso que la cuenta no tiene |
| [[GITHUB_ORGS_LIST_ATTESTATIONS]] | la organización no tiene atestaciones para ese digest. | No: sin procedencia publicada |
| [[GITHUB_ORGS_LIST_ATTESTATIONS_BULK]] | llama a `/orgs/SiberIA-Solutions/attestations/bulk-list?per_page=30` sin incluir los `subject_digests`, que la | No: sin procedencia publicada |
| [[GITHUB_ORGS_LIST_INVITATION_TEAMS]] | 1` la API responde 404 en `/orgs/SiberIA-Solutions/invitations/1/teams`. La organización no tiene invitaciones | No: recurso que la cuenta no tiene |
| [[GITHUB_PROJECTS_GET_FIELD_FOR_ORG]] | ese endpoint REST no está disponible. | No: API no pública |
| [[GITHUB_PROJECTS_GET_FIELD_FOR_USER]] | 404 `Not Found` en `/users/jaminsmoke/projects/fields` con el `field_id` del nodo y con `1`. | No: API no pública |
| [[GITHUB_PULL_REQUEST_STACKS_GET]] | La API devolvió 404 para el repositorio de prueba; no hay un `stack_number` real que usar como ejemplo. | No: recurso que la cuenta no tiene |
| [[GITHUB_SECURITY_ADVISORIES_GET_REPOSITORY_ADVISORY_COMMENT]] | no hay avisos de seguridad de repositorio en ninguno de los 49 repositorios disponibles, así que no existe un  | No: recurso que la cuenta no tiene |
| [[GITHUB_USERS_GET_GPG_KEY_FOR_AUTHENTICATED_USER]] | []`), así que no existe ningún ID válido que consultar. | No: permiso de cuenta del token |
| [[GITHUB_USERS_GET_PUBLIC_SSH_KEY_FOR_AUTHENTICATED_USER]] | 404 `Not Found` con `key_id=125765722`, aunque esa clave aparece en `GITHUB_LIST_PUBLIC_KEYS_FOR_A_USER`. El e | No: permiso de cuenta del token |
| [[GITHUB_USERS_GET_SSH_SIGNING_KEY_FOR_AUTHENTICATED_USER]] | []`), así que no hay ID válido. | No: permiso de cuenta del token |
| [[GITHUB_USERS_LIST_ATTESTATIONS_BULK]] | los `subject_digests` no viajan en la petición, y la API los espera en el cuerpo de un POST. | No: sin procedencia publicada |
| [[GITHUB_USERS_LIST_GPG_KEYS_FOR_AUTHENTICATED_USER]] | []`. | No: permiso de cuenta del token |
| [[GITHUB_USERS_LIST_SSH_SIGNING_KEYS_FOR_AUTHENTICATED_USER]] | el token no tiene el permiso de cuenta correspondiente. La variante pública responde con `keys: []`. | No: permiso de cuenta del token |
