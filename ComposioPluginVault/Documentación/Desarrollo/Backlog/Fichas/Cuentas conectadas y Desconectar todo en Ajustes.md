---
estado: Por hacer
prioridad: Media
area: Ajustes
tipo: Mejora
esfuerzo: M
orden: 130
creado: 2026-12-08
depende_de:
  - "[[No mostrar User ID en avisos flotantes]]"
propuesta: P10
origen: Revisión seguridad Composio 2026-12-08
cssclasses:
  - backlog
---

# Cuentas conectadas y Desconectar todo en Ajustes

## Contexto / Problema

> [!info] Situación actual
> Las cuentas conectadas solo se ven en el panel. El `user_id` es un texto libre (`src/ui/settings.ts:363-427`) y cambiarlo crea una sesión nueva y deja de mostrar las cuentas del anterior. No hay una acción única para borrar clave, sesión y cachés.
>
> **Hoy en el código**
> - `listConnectedAccounts` ya admite `projectWide` y pagina hasta 10 veces (`src/api/composio.ts:346-372`). La pestaña Conexiones del panel muestra las cuentas del `user_id` actual (`src/ui/panel.ts:974-1210`).
> - `renderUserRow` pide un texto libre y avisa de que se creará una sesión nueva al cambiarlo (`src/ui/settings.ts:363-427`).
> - Cada pieza de «Desconectar todo» existe por separado: borrar clave (`settings.ts:340-347`), borrar sesión (`settings.ts:208`, `composio.ts:382-384`), limpiar y vaciar cachés (`settings.ts:150-180`) y refrescar el contexto (`main.ts:736`).

## Por qué importa

> [!warning] Impacto
> El usuario no ve desde Ajustes qué cuentas usa el plugin ni con qué `user_id`. Desconectar de forma completa es útil al cambiar de equipo o si se sospecha una filtración.

## Propuesta

> [!tip] Qué haremos
> - Listar en Ajustes las cuentas conectadas: app, alias, estado y `user_id`, con «reconectar» y enlace para revocar en Composio.
> - `user_id` como desplegable con los que ya existen, con confirmación antes de cambiarlo.
> - Botón **Desconectar todo**: borra sesión, claves y cachés.
>
> **Diseño propuesto**
> - Una sección «Cuentas conectadas» en Ajustes con la lista de cuentas (app, alias, estado, `user_id`) a partir de `listConnectedAccounts({ projectWide: true })` agrupada por `user_id`. Acciones por cuenta: reconectar (reutiliza `connectToolkit`) y enlace para revocar en Composio.
> - `user_id` como desplegable con los existentes. Cambiarlo pide confirmación con un `Modal`. Reutiliza el selector de [[No mostrar User ID en avisos flotantes]].
> - Botón **Desconectar todo** con confirmación: borra claves, sesiones y cachés, y llama a `refreshContext()`. Deja el plugin como recién instalado.
>
> **Pregunta abierta:** ¿«Desconectar todo» debe borrar también las cuentas conectadas en Composio, o solo las credenciales locales? Es una acción destructiva y remota (habría que llamar al endpoint de borrado de cuentas conectadas, aún por verificar). Propongo solo borrado local, con un enlace al panel de Composio para revocar, y dejar el borrado remoto como botón aparte con confirmación reforzada.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] Ajustes muestra las cuentas conectadas del `user_id` actual.
> - [ ] Cambiar el `user_id` pide confirmación y explica que se dejarán de ver las cuentas anteriores.
> - [ ] «Desconectar todo» deja el plugin como recién instalado, sin claves en disco.
> - [ ] «Desconectar todo» borra sesión, claves en cualquier almacén, cachés de herramientas, toolkits y bloques, y deja el estado igual que una instalación nueva.
> - [ ] La lista de cuentas no muestra datos sensibles sin que se pidan (el `displayName` queda oculto hasta pulsar «Mostrar»).

## Plan / Tareas

> [!abstract] Pasos
> <!-- Pasos de implementación, en orden. -->
>
> - [ ] Esperar a [[No mostrar User ID en avisos flotantes]] (selector de `user_id` reutilizable).
> - [ ] Extraer una función `groupAccountsByUser(accounts)` con tests.
> - [ ] Crear la sección «Cuentas conectadas» en `settings.ts` con carga bajo demanda y estados de error.
> - [ ] Cambiar la fila `user_id` a desplegable con confirmación (`settings.ts:363-427`).
> - [ ] Implementar «Desconectar todo» reutilizando las funciones existentes de borrado de clave, sesión y cachés.
> - [ ] Si se decide, verificar y añadir el borrado remoto.
> - [ ] Probar a mano: cambiar `user_id`, desconectar y volver a configurar.

## Verificación

> [!success] Antes de cerrar
> - [ ] Tests pasan
> - [ ] Build OK
> - [ ] Probado en Obsidian
> - [ ] Docs / changelog actualizados
> - [ ] Revisión de seguridad (si aplica)

## Documentación / Enlaces

> [!note] Enlaces
> **Depende de:** [[No mostrar User ID en avisos flotantes]]
>
> - Composio: [proyectos, usuarios y cuentas conectadas](https://docs.composio.dev/docs/projects)
> - Obsidian: [`Setting`](https://docs.obsidian.md/Reference/TypeScript+API/Setting) y [`Modal`](https://docs.obsidian.md/Reference/TypeScript+API/Modal)
> - Relacionadas: [[Migrar el almacén de claves a SecretStorage de Obsidian]] (el borrado debe cubrir también el secreto) y [[Asistente de primera vez y tarjeta de seguridad]].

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
