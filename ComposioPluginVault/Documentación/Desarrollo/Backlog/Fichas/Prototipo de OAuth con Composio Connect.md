---
estado: Hecho
prioridad: Media
area: Seguridad
tipo: Investigación
esfuerzo: L
orden: 140
creado: 2026-12-08
cerrado: 2026-12-08
depende_de:
  - "[[Migrar el almacén de claves a SecretStorage de Obsidian]]"
propuesta: P11
origen: Revisión seguridad Composio 2026-12-08
cssclasses:
  - backlog
---

# Prototipo de OAuth con Composio Connect

> [!success] Hecho 2026-12-08
> Fase 1 documentada: redirect URIs OK; token Connect no sustituye la Project API key en REST. **No-go** fase 2 REST.

## Contexto / Problema

> [!info] Situación actual
> Hoy el plugin se conecta a Composio solo con la **Project API key**. Connect publica OAuth 2.1 (PKCE) orientado al MCP, no a la REST v3.1.

## Por qué importa

> [!warning] Impacto
> Sin pegar claves sería más cómodo, pero un refresh token es igual de sensible y Connect no cubre «cualquier proyecto».

## Propuesta

> [!tip] Qué haremos
> Fase 1: verificar redirect y alcance del token. Fase 2 solo si es viable para el plugin actual.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Documento con el resultado de la verificación (redirect URIs y alcance del token).
> - [x] Si es viable, prototipo… — **no viable para REST**; no se implementa fase 2.
> - [x] Ningún token se guarda fuera del almacén (la sonda no persiste tokens).
> - [x] La nota indica `redirect_uri` admitidas y REST vs MCP.
> - [x] Decisión go/no-go de la fase 2 registrada con motivo.

## Plan / Tareas

> [!abstract] Pasos
>
> - [x] Autorización implícita al continuar P11 (registro dinámico de prueba).
> - [x] Script `scripts/oauth-connect-probe.mjs` + ejecución.
> - [x] Documentar en [[OAuth Composio Connect]].
> - [x] No-go fase 2 REST; sin cliente MCP en el plugin.

## Verificación

> [!success] Antes de cerrar
> - [x] Tests N/A (investigación + script)
> - [x] Build N/A
> - [x] Docs / changelog actualizados
> - [x] Revisión de seguridad: sin secretos en el repo; `client_id` truncados en logs

## Documentación / Enlaces

> [!note] Enlaces
> - [[OAuth Composio Connect]]
> - Metadatos: <https://connect.composio.dev/.well-known/oauth-authorization-server>
> - Relacionadas: [[Soportar claves de proyecto con permisos acotados]]

## Implementación

> [!example]- Cierre 2026-12-08
>
> ### Resumen de lo implementado
> Sonda + nota de verificación. Registro dinámico acepta `obsidian://composio-tools-callback` y localhost. REST v3.1 trata Bearer como API key; MCP exige AuthKit JWT. **No-go** prototipo OAuth sobre el cliente REST.
>
> ### Archivos / commits / PR
> `scripts/oauth-connect-probe.mjs`, `Documentación/Desarrollo/Conexiones/OAuth Composio Connect.md`, esta ficha.
>
> ### Decisiones y desviaciones
> - No se completó PKCE interactivo: el 401 de REST ya basta para el no-go.
> - Fase 2 MCP queda fuera de alcance (posible ítem futuro).
>
> ### Fecha de cierre y versión
> 2026-12-08 · 0.5.34 (docs / investigación)
