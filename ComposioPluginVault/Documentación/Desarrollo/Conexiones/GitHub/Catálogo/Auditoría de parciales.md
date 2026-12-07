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
- **3** en la segunda: pilas de pull requests (lista vacía), límite de PRs abiertos (respuesta con datos: `enabled: false`) y excepciones al límite (lista vacía).

## Parciales por causa

| Causa | Fichas | Qué haría falta |
| --- | --- | --- |
| 404 de recurso o función inexistente | 140 | Copilot, Spaces, runners alojados, rulesets, campañas o secretos que la cuenta y la organización no tienen |
| 403 de permiso sobre repositorio | 54 | Administración del repositorio o scopes que el token no incluye |
| 403 de administración de organización | 17 | `admin:org` |
| Esquema vacío | 16 | Que Composio publique el esquema de esas tools |
| Listas vacías con respuesta 200 | 13 | Datos reales: no se inventan recursos para documentar |
| `read:packages` | 12 | Scope de paquetes |
| 402 de facturación | 11 | Método de pago para consultar límites de caché |
| Endpoint retirado | 11 | Sustituir por rulesets, LFS o la API de Git; son fichas informativas |
| `admin:org` explícito | 9 | Igual que el bloque de organización |
| JWT o installation token | 8 | Credenciales de GitHub App |
| Otras (422, atestaciones, casos raros) | 17 | Casos concretos descritos en cada ficha |

Las cifras suman 316.

## Correcciones de motivo

- `GITHUB_LIST_STARGAZERS` y `GITHUB_LIST_WATCHERS`: con repositorios ajenos la tool construye `/repositories/{id}/stargazers` y `/subscribers`, rutas que no existen; por eso daban 404 incluso con repositorios públicos grandes. Funcionan con repositorios de la cuenta.
- `GITHUB_GET_LARGE_FILES` y `GITHUB_DELETE_A_TAG_PROTECTION_STATE_FOR_A_REPOSITORY` estaban sin motivo escrito; ahora lo llevan y apuntan a la API que las sustituye.
- `GITHUB_CHECK_IF_USER_IS_BLOCKED_BY_AUTHENTICATED_USER`: un cuerpo vacío es la respuesta correcta (204 = no bloqueado), no un fallo.

## Siguiente paso previsto

Crear un repositorio de pruebas, generar en él los recursos que faltan (releases, tags, rulesets, secretos, entornos, avisos, pilas) y volver a probar el bloque de 404. El repositorio se borra al terminar.
