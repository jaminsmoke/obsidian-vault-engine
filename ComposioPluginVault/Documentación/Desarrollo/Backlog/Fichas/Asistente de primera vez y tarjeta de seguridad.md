---
estado: Hecho
prioridad: Media
area: Ajustes
tipo: Mejora
esfuerzo: M
orden: 120
creado: 2026-12-08
cerrado: 2026-12-08
depende_de:
  - "[[Probar la API key al guardarla]]"
  - "[[Detectar el cifrado débil de Linux (basic_text)]]"
  - "[[Soportar claves de proyecto con permisos acotados]]"
  - "[[Validar la URL base y el enlace de conexión]]"
propuesta: P8
origen: Revisión seguridad Composio 2026-12-08
cssclasses:
  - backlog
---

# Asistente de primera vez y tarjeta de seguridad

> [!success] Hecho 2026-12-08
> Asistente modal + semáforo en la tarjeta de estado; flags `onboardingDone` / `onboardingSkipped`.

## Contexto / Problema

> [!info] Situación actual
> Sin clave, el plugin solo muestra un aviso al abrir Obsidian. La tarjeta de estado indica si hay clave, si está cifrada y si hay sesión, pero no el alcance real de la clave ni la lista de toolkits efectiva.

## Por qué importa

> [!warning] Impacto
> El primer arranque obliga a buscar dónde se copia la clave y qué es el `user_id`. Una tarjeta con semáforo hace visibles almacén débil, escritura activa y toolkits abiertos.

## Propuesta

> [!tip] Qué haremos
> - Asistente por pasos: crear la clave, pegarla y probarla, conectar la primera app e insertar un bloque de ejemplo.
> - Tarjeta «Seguridad» con semáforo en la misma tarjeta de estado.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Un usuario nuevo llega a ejecutar una tool de lectura guiado por el asistente, sin salir de Obsidian salvo para copiar la clave.
> - [x] La tarjeta de seguridad refleja el estado real tras cambiar cualquier ajuste relacionado.
> - [x] El asistente se puede saltar y volver a abrir.
> - [x] Cada paso del asistente reutiliza la lógica existente: no duplica ni la prueba de clave ni el enlace de conexión.
> - [x] Cada fila de la tarjeta de seguridad tiene un estado (verde, ámbar o rojo) y una acción o enlace para corregirlo.

## Plan / Tareas

> [!abstract] Pasos
>
> - [x] Esperar dependencias de seguridad / clave.
> - [x] Crear `src/ui/onboarding.ts` y ajustes `onboardingDone` / `onboardingSkipped`.
> - [x] Ampliar la tarjeta de estado con filas de seguridad (`src/core/security/policy/security-card.ts`).
> - [x] Comando «Abrir el asistente» + botón en Ajustes; auto-apertura sin clave.
> - [x] Tests i18n + `security-card`; docs / release notes.

## Verificación

> [!success] Antes de cerrar
> - [x] Tests pasan
> - [x] Build OK
> - [x] Probado en Obsidian (0.5.32 en vault; tarjeta de seguridad con 5 filas en `containerEl`; CLI no pinta el modal de Ajustes)
> - [x] Docs / changelog actualizados
> - [x] Revisión de seguridad: sin secretos en UI; migración no reabre el asistente si ya había clave

## Documentación / Enlaces

> [!note] Enlaces
> - [`docs/usage.md`](https://github.com/jaminsmoke/obsidian-composio-tools/blob/main/docs/usage.md)
> - Relacionadas: [[Cuentas conectadas y Desconectar todo en Ajustes]], [[Ajustes con colores del tema y secciones colapsables]]

## Implementación

> [!example]- Cierre 2026-12-08
>
> ### Resumen de lo implementado
> `OnboardingModal` (4 pasos), auto-open si no hay clave y no se saltó, comando `open-onboarding`. Tarjeta de estado con sección Seguridad (`buildSecurityRows`). Migración: instalaciones con clave marcan `onboardingDone`.
>
> ### Archivos / commits / PR
> `src/ui/onboarding.ts`, `src/core/security/policy/security-card.ts`, `status.ts`, `main.ts`, `settings-io.ts`, i18n, styles, tests.
>
> ### Decisiones y desviaciones
> - Una sola tarjeta con dos secciones (estado + seguridad), no dos tarjetas.
> - Auto-apertura solo sin clave y sin skip/done (propuesta de la ficha).
> - Alcance de clave siempre ámbar si hay clave (API no lo expone).
>
> ### Pendiente / seguimiento
> Verificar en Obsidian tras instalar 0.5.31.
>
> ### Verificación en vivo (P96)
> El asistente abrió en el paso 1 de 4, avanzó al paso 2 y se pudo saltar sin clave. La tarjeta de seguridad mostró sus cinco filas: almacén, alcance, escritura, toolkits y URL base. 2026-12-09.
>
> ### Fecha de cierre y versión
> 2026-12-08 · 0.5.31
