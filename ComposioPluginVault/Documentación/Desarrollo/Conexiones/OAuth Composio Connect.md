---
tags:
  - composio
  - oauth
  - investigación
creado: 2026-12-08
propuesta: P11
---

# OAuth Composio Connect — verificación P11

Sonda del 2026-12-08 con `scripts/oauth-connect-probe.mjs` (sin guardar `client_id` ni tokens).

## Metadatos

Fuente: `https://connect.composio.dev/.well-known/oauth-authorization-server`

| Campo | Valor |
| --- | --- |
| issuer | `https://connect.composio.dev` |
| authorization | `https://connect.composio.dev/oauth/authorize` |
| token | `https://login.composio.dev/oauth2/token` |
| registration | `https://login.composio.dev/oauth2/register` |
| PKCE | `S256` |
| auth del cliente | `none` (cliente público) |
| grants | `authorization_code`, `refresh_token` |
| scopes | `openid`, `profile`, `email`, `offline_access` |

## `redirect_uri` admitidas (registro dinámico)

`POST` a `registration_endpoint` con `token_endpoint_auth_method: none` y `application_type: native` → **201** para:

- `obsidian://composio-tools-callback`
- `http://127.0.0.1:8765/callback`
- `http://localhost:8765/callback`

Cualquiera de las tres sirve para un callback en Obsidian (protocol handler) o bucle local.

## Alcance del token (REST v3.1 vs MCP)

Sin login interactivo completo (hace falta navegador). Pruebas con Bearer inválido:

| Destino | Resultado |
| --- | --- |
| `GET https://backend.composio.dev/api/v3.1/tools?limit=1` | **401** `APIKey_InvalidAPIKey` — el backend trata el Bearer como **API key**, no como sesión OAuth de Connect |
| `POST https://connect.composio.dev/mcp` (`initialize`) | **401** — exige **AuthKit JWT** de Connect / cuenta Composio coincidente |

Conclusión fuerte: el OAuth de Connect está pensado para el **endpoint MCP** (meta-tools), no como sustituto de la Project API key en la REST v3.1 que usa el plugin hoy.

## Decisión go / no-go (fase 2)

**No-go** para un «modo personal» OAuth que reutilice el cliente REST actual.

Motivos:

1. Sustituir la Project API key por el access token de Connect obligaría a **reimplementar descubrimiento y ejecución sobre MCP**, no un cambio de cabecera.
2. Connect cubre el espacio de consumidor / personal, no «elegir cualquier organización o proyecto» sin clave.
3. Un refresh token OAuth es igual de sensible que una clave; el beneficio (no pegar la key) no compensa el coste de un segundo stack.

**Sí queda viable a futuro** (ítem aparte, no P11): prototipo experimental MCP-only, sin tocar el camino REST de producción.

## Pendiente no bloqueante

- Completar un login PKCE manual una vez (navegador + `obsidian://…`) solo confirmaría el JWT frente a MCP; no cambia el no-go REST.
- Revocar / ignorar los `client_id` de prueba creados por el registro dinámico (clientes públicos de un solo uso de la sonda).
