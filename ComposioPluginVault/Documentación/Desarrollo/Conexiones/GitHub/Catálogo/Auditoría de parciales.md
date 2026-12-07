---
tags:
  - composio
  - github
  - auditoria
---

# Auditoría de parciales

Revisión de las fichas en estado `parcial`, hecha con llamadas reales contra la conexión actual, no solo releyendo el motivo anterior.

## Criterio de estado

- `completado`: la tool responde y la respuesta está verificada, **aunque el resultado venga vacío**. La ficha lo dice expresamente y trae un bloque que funciona.
- `parcial`: la tool no da una respuesta reproducible con las credenciales actuales, o su esquema llega vacío. La ficha lleva el motivo concreto y qué haría falta para desbloquearla.

## Resultado de la revisión

- Se probaron las lecturas que estaban en parcial por «sin datos» o por 404 de recurso propio.
- **14 pasan a completado** con respuesta vacía verificada: estrellas y watchers del repositorio propio, colaboradores externos, invitaciones de repositorio y de la cuenta, invitaciones pendientes y fallidas de la organización, Spaces del usuario, atestaciones del usuario, claves de despliegue, campañas de la organización, migraciones del usuario, entregas del webhook real y comprobación de bloqueo (204).
- **319 siguen en parcial**, agrupadas por causa.

## Parciales por causa

| Causa | Fichas | Qué haría falta |
| --- | --- | --- |
| 404 de recurso o función inexistente | 142 | Copilot, Spaces, runners alojados, rulesets, campañas o secretos que la cuenta y la organización no tienen |
| 403 de permiso sobre repositorio | 54 | Administración del repositorio o scopes que el token no incluye |
| 403 de administración de organización | 17 | `admin:org` |
| Listas vacías con respuesta 200 | 13 | Datos reales: no se inventan recursos para documentar |
| Esquema vacío | 16 | Que Composio publique el esquema de esas tools |
| `read:packages` | 12 | Scope de paquetes |
| 402 de facturación | 11 | Método de pago para consultar límites de caché y almacenamiento |
| Endpoint retirado | 11 | Sustituir por rulesets, LFS o la API de Git; son fichas informativas |
| `admin:org` explícito | 9 | Igual que el bloque de organización |
| JWT o installation token | 8 | Credenciales de GitHub App |
| Otras (422, atestaciones, casos raros) | 22 | Casos concretos descritos en cada ficha |

Las cifras suman 319.

## Correcciones de motivo

- `GITHUB_LIST_STARGAZERS` y `GITHUB_LIST_WATCHERS`: con repositorios ajenos la tool construye `/repositories/{id}/stargazers` y `/subscribers`, rutas que no existen; por eso daban 404 incluso con repositorios públicos grandes. Funcionan con repositorios de la cuenta.
- `GITHUB_GET_LARGE_FILES` y `GITHUB_DELETE_A_TAG_PROTECTION_STATE_FOR_A_REPOSITORY` estaban sin motivo escrito; ahora lo llevan y apuntan a la API que las sustituye.
- `GITHUB_CHECK_IF_USER_IS_BLOCKED_BY_AUTHENTICATED_USER`: un cuerpo vacío es la respuesta correcta (204 = no bloqueado), no un fallo.
