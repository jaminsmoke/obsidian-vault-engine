---
estado: Por hacer
prioridad: Media
area: Ajustes
tipo: Mejora
esfuerzo: M
orden: 120
creado: 2026-12-08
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

## Contexto / Problema

> [!info] Situación actual
> Sin clave, el plugin solo muestra un aviso al abrir Obsidian (`src/main.ts:158-162`). La tarjeta de estado de Ajustes (`src/ui/settings.ts:240-291`) indica si hay clave, si está cifrada y si hay sesión, pero no el alcance real de la clave ni la lista de toolkits efectiva.
>
> **Hoy en el código**
> - El único aviso de primer uso es un `Notice` al cargar Obsidian sin clave (`src/main.ts:158-162`).
> - La tarjeta de estado muestra «Plugin configurado», «Claves cifradas» y «Sesión activa» (`src/ui/settings.ts:240-291`), pero no el alcance de la clave, ni los toolkits efectivos, ni si la escritura está activa.
> - Ya existe lo que el asistente reutilizaría: «Probar conexión» (`composio.ts:374-380`), el enlace de conexión (`composio.ts:322-332`), la pestaña Conexiones del panel (`src/ui/panel.ts:974-1210`) y los fragmentos de bloque de ejemplo (`src/lib/snippet.ts`).

## Por qué importa

> [!warning] Impacto
> El primer arranque obliga a buscar dónde se copia la clave y qué es el `user_id`. Una tarjeta de seguridad con semáforo daría confianza y haría visibles los riesgos (almacén débil, clave total, escritura activa).
>
> El primer arranque obliga a buscar dónde se copia la clave y qué es el `user_id`. Una tarjeta con semáforo, además, haría visibles los riesgos que ahora no se ven.

## Propuesta

> [!tip] Qué haremos
> - Asistente por pasos: crear la clave en Composio (con enlace), pegarla, probarla, conectar la primera app e insertar un bloque de ejemplo.
> - Tarjeta «Seguridad» con semáforo: almacén de claves (SecretStorage, `safeStorage`, `basic_text`), alcance de la clave, escritura global y toolkits permitidos efectivos.
>
> **Diseño propuesto**
> - **Asistente.** Un `Modal` con cuatro pasos: (1) crear la clave (enlace, y recomendar una acotada según [[Soportar claves de proyecto con permisos acotados]]); (2) pegarla y probarla con la prueba de [[Probar la API key al guardarla]]; (3) conectar la primera app (reutiliza `connectToolkit`); (4) insertar un bloque de lectura de ejemplo con `lib/snippet.ts`. Estado en `onboardingDone` y `onboardingSkipped`. Se reabre con un comando y un botón en Ajustes.
> - **Tarjeta de seguridad** con semáforo (verde, ámbar, rojo) y una línea por riesgo: almacén de claves (usa [[Detectar el cifrado débil de Linux (basic_text)]]), alcance de la clave, escritura global (`allowWriteActions`), toolkits efectivos (cuántos y si el límite es del servidor) y URL base válida ([[Validar la URL base y el enlace de conexión]]).
>
> **Pregunta abierta:** ¿el asistente se abre solo en el primer arranque o solo bajo demanda (comando y botón)? Propongo abrirlo solo si no hay clave guardada, con «Saltar» visible y sin volver a mostrarse tras saltarlo.
>
> **Pregunta abierta:** ¿la tarjeta de seguridad sustituye a la de estado o va debajo? Propongo una sola tarjeta con dos secciones, para no alargar Ajustes.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] Un usuario nuevo llega a ejecutar una tool de lectura guiado por el asistente, sin salir de Obsidian salvo para copiar la clave.
> - [ ] La tarjeta de seguridad refleja el estado real tras cambiar cualquier ajuste relacionado.
> - [ ] El asistente se puede saltar y volver a abrir.
> - [ ] Cada paso del asistente reutiliza la lógica existente: no duplica ni la prueba de clave ni el enlace de conexión.
> - [ ] Cada fila de la tarjeta de seguridad tiene un estado (verde, ámbar o rojo) y una acción o enlace para corregirlo.

## Plan / Tareas

> [!abstract] Pasos
> <!-- Pasos de implementación, en orden. -->
>
> - [ ] Esperar a [[Probar la API key al guardarla]], [[Detectar el cifrado débil de Linux (basic_text)]] y [[Soportar claves de proyecto con permisos acotados]].
> - [ ] Diseñar en papel los cuatro pasos y los textos, con Jorge.
> - [ ] Crear `src/ui/onboarding.ts` (`Modal`) y los ajustes `onboardingDone` y `onboardingSkipped`.
> - [ ] Convertir `renderStatusCard` en la tarjeta de seguridad con filas y estados (`settings.ts:240-291`).
> - [ ] Añadir el comando «Abrir el asistente» junto a los de `main.ts` y el botón en Ajustes.
> - [ ] Probar a mano con una instalación limpia, sin clave y con una clave acotada.

## Verificación

> [!success] Antes de cerrar
> - [ ] Tests pasan
> - [ ] Build OK
> - [ ] Probado en Obsidian
> - [ ] Docs / changelog actualizados
> - [ ] Revisión de seguridad (si aplica)

## Documentación / Enlaces

> [!note] Enlaces
> **Depende de:** [[Probar la API key al guardarla]], [[Detectar el cifrado débil de Linux (basic_text)]], [[Soportar claves de proyecto con permisos acotados]] y [[Validar la URL base y el enlace de conexión]] (la tarjeta muestra su estado).
>
> - Composio: [primeros pasos y tipos de clave](https://docs.composio.dev/reference/authenticating-to-composio)
> - Obsidian: [`Modal`](https://docs.obsidian.md/Reference/TypeScript+API/Modal) y [`Setting`](https://docs.obsidian.md/Reference/TypeScript+API/Setting)
> - [[Panel y uso]]
> - Relacionadas: [[Cuentas conectadas y Desconectar todo en Ajustes]] y [[Ajustes con colores del tema y secciones colapsables]].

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
