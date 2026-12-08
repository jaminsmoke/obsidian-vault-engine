---
estado: Por hacer
prioridad: Media
area: Seguridad
tipo: Investigación
esfuerzo: L
orden: 140
creado: 2026-12-08
depende_de:
  - "[[Migrar el almacén de claves a SecretStorage de Obsidian]]"
propuesta: P11
origen: Revisión seguridad Composio 2026-12-08
cssclasses:
  - backlog
---

# Prototipo de OAuth con Composio Connect

## Contexto / Problema

> [!info] Situación actual
> Hoy el plugin se conecta a Composio solo con la **Project API key**, que hay que copiar y pegar.
>
> **Estado de la verificación** (consultas públicas del 8 dic 2026, sin credenciales)
> - `https://connect.composio.dev/mcp` publica metadatos OAuth 2.1 estándar: PKCE `S256`, cliente público (`token_endpoint_auth_methods: none`), registro dinámico en `login.composio.dev/oauth2/register` y tokens de refresco.
> - Ese OAuth da acceso al endpoint MCP de Composio Connect (siete meta-tools), no a la API REST v3.1 que usa el plugin.
> - No se ha podido comprobar qué `redirect_uri` acepta el registro ni si el token Bearer vale para REST v3.1.

## Por qué importa

> [!warning] Impacto
> Jorge quiere ofrecer también **OAuth**, sin pegar claves, y poder elegir entre el espacio personal, otra organización o un proyecto concreto. Composio Connect (`https://connect.composio.dev/mcp`) publica metadatos OAuth 2.1 estándar con PKCE S256, cliente público y registro dinámico. Pero da acceso al endpoint MCP con 7 meta-tools, no a la API REST v3.1 que usa el plugin. Un refresh token OAuth es igual de sensible que una clave.

## Propuesta

> [!tip] Qué haremos
> - Verificar antes: qué `redirect_uri` admite el registro dinámico (¿`obsidian://…`?, ¿`http://127.0.0.1:puerto`?) y si el token Bearer vale para la REST v3.1.
> - Si es viable, prototipo de «modo personal» opcional con OAuth PKCE y el refresh token guardado en SecretStorage.
> - Mantener la clave de proyecto como opción principal.
>
> **Diseño propuesto (en dos fases)**
> - **Fase 1, verificación sin tocar el plugin.** Script local desechable que (a) consulta los metadatos, (b) registra un cliente público con una `redirect_uri` de prueba (`obsidian://composio-tools-callback`, y después `http://127.0.0.1:<puerto>/callback`), (c) completa un inicio de sesión con PKCE, y (d) prueba el token contra `GET /tools?limit=1` de REST v3.1 y contra `initialize` y `tools/list` de MCP. El resultado se documenta en una nota de `Documentación/Desarrollo/Conexiones/`.
> - **Fase 2, solo si la fase 1 es favorable.** «Modo personal» opcional: cliente MCP mínimo (`src/api/connect-mcp.ts`), callback con `registerObsidianProtocolHandler` o servidor de bucle local, y el token de refresco en SecretStorage ([[Migrar el almacén de claves a SecretStorage de Obsidian]]). La clave de proyecto sigue siendo la opción principal.
>
> **Pregunta abierta:** el registro dinámico crea un cliente en `login.composio.dev`, una acción externa en tu cuenta de Composio. ¿Autorizas ese registro para la prueba?
>
> **Pregunta abierta:** OAuth de Connect solo cubre tu espacio personal (el proyecto de consumidor), no «otra organización» ni «un proyecto concreto». ¿Aceptas ese alcance como «modo personal», o el objetivo de elegir cualquier proyecto sin pegar claves queda fuera?
>
> **Pregunta abierta:** si el token no sirve para REST v3.1, adoptar OAuth obliga a reimplementar el descubrimiento y la ejecución sobre MCP. ¿Se hace go/no-go después de la fase 1? Propongo que sí.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] Documento con el resultado de la verificación (redirect URIs y alcance del token).
> - [ ] Si es viable, un prototipo inicia sesión en el navegador sin pegar claves y lista al menos las apps conectadas.
> - [ ] Ningún token se guarda fuera del almacén de secretos.
> - [ ] La nota de verificación indica la `redirect_uri` admitida (o que ninguna sirve) y si el token Bearer funciona en REST v3.1 y en MCP.
> - [ ] La decisión go/no-go de la fase 2 queda registrada con su motivo.

## Plan / Tareas

> [!abstract] Pasos
> <!-- Pasos de implementación, en orden. -->
>
> - [ ] Obtener la autorización de Jorge para el registro dinámico de un cliente de prueba (pregunta abierta).
> - [ ] Escribir el script de verificación fuera del repositorio (o ignorado por git) y ejecutarlo con PKCE.
> - [ ] Probar el token contra REST v3.1 y contra MCP, y documentar el resultado.
> - [ ] Decidir go/no-go y, si es go, diseñar el cliente MCP mínimo y el flujo de callback.
> - [ ] Implementar el prototipo tras [[Migrar el almacén de claves a SecretStorage de Obsidian]], con el refresh token en SecretStorage.
> - [ ] Probar el cierre de sesión, la revocación y el comportamiento con el token caducado.

## Verificación

> [!success] Antes de cerrar
> - [ ] Tests pasan
> - [ ] Build OK
> - [ ] Probado en Obsidian
> - [ ] Docs / changelog actualizados
> - [ ] Revisión de seguridad (si aplica)

## Documentación / Enlaces

> [!note] Enlaces
> **Depende de:** [[Migrar el almacén de claves a SecretStorage de Obsidian]]
>
> - [Composio Connect](https://docs.composio.dev/docs/composio-connect.md)
> - [Agentes de consumidor](https://docs.composio.dev/docs/consumer-agents)
>
> - Composio: [Composio Connect](https://docs.composio.dev/docs/composio-connect) y [CLI y login](https://docs.composio.dev/docs/cli)
> - Metadatos OAuth: <https://connect.composio.dev/.well-known/oauth-authorization-server>
> - MCP: [autorización](https://modelcontextprotocol.io/specification/2025-06-18/basic/authorization)
> - RFC: [8252 (OAuth en apps nativas)](https://www.rfc-editor.org/rfc/rfc8252), [7591 (registro dinámico)](https://www.rfc-editor.org/rfc/rfc7591), [7636 (PKCE)](https://www.rfc-editor.org/rfc/rfc7636)
> - Obsidian: [`registerObsidianProtocolHandler`](https://docs.obsidian.md/Reference/TypeScript+API/Plugin/registerObsidianProtocolHandler)
> - Relacionadas: [[Rehacer o quitar la Organization API key]] y [[Soportar claves de proyecto con permisos acotados]].

## Implementación

> [!example]- Rellenar al terminar
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
>
> ### Resumen de lo implementado
>
> ### Archivos / commits / PR
>
> ### Decisiones y desviaciones
>
> ### Pendiente / seguimiento
>
> ### Fecha de cierre y versión
