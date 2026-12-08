---
estado: Por hacer
prioridad: Alta
area: Seguridad
tipo: Seguridad
esfuerzo: S
orden: 50
creado: 2026-12-08
depende_de:
  - "[[Validar la URL base y el enlace de conexión]]"
propuesta: P5
origen: Revisión seguridad Composio 2026-12-08
cssclasses:
  - backlog
---

# Probar la API key al guardarla

## Contexto / Problema

> [!info] Situación actual
> Al guardar la Project API key, el aviso dice «guardada y cifrada» sin comprobar que la clave funcione ni que tenga el formato esperado (`src/ui/settings.ts:312-331`, `src/main.ts:664-691`). «Probar conexión» existe, pero es un botón aparte (`src/ui/settings.ts:483-502`, `src/api/composio.ts:374-380`).
>
> **Hoy en el código**
> - `save()` solo comprueba que el campo no esté vacío y la confirmación es un `Notice` «guardada y cifrada» (`src/ui/settings.ts:312-331`).
> - La prueba real ya existe: `ComposioClient.validateProjectKey()` crea una sesión y pide `GET /tools?limit=1` (`src/api/composio.ts:374-380`). Solo la lanza el botón «Probar conexión» (`settings.ts:483-502`).
> - `ComposioError` ya trae el código HTTP (`composio.ts:93`, `:171-175`) y los mensajes salen del cuerpo de la respuesta, recortado a 240 caracteres. Hoy llegan tal cual a un `Notice`.
> - `accountScope` incluye la clave cifrada (`composio.ts:121-124`), así que guardar otra clave invalida cachés y sesión.

## Por qué importa

> [!warning] Impacto
> El usuario puede creer que está conectado con una clave mal pegada, rotada o de otro tipo (por ejemplo, una *user API key* `uak_` enviada como `x-api-key`). Los errores de Composio llegan como texto crudo en un Notice.

## Propuesta

> [!tip] Qué haremos
> - Comprobar el formato básico antes de guardar (prefijo y longitud razonables, sin registrar la clave).
> - Lanzar «Probar conexión» automáticamente tras guardar y mostrar el resultado en línea: válida, inválida o acotada.
> - Traducir los errores a mensajes accionables: 401 → «la clave es inválida o fue rotada, pega una nueva»; 403 → «la clave no tiene permiso»; 429 → «límite de peticiones, reintenta en unos minutos».
>
> **Diseño propuesto**
> - `checkKeyShape(clave, tipo)` en `src/lib/`: recorta, rechaza espacios internos y saltos de línea, y avisa si el prefijo no es `ak_` para la clave de proyecto o si parece de otro tipo (`uak_…`). Sin longitud fija: Composio no la documenta.
> - Tras guardar con `setProjectApiKey` (`main.ts:664-691`) se llama a `validateProjectKey()` y se pinta el resultado al lado del campo con las clases ya existentes `is-ok` e `is-error` (`settings.ts:492`, `:497`). Estados: válida, inválida (401), sin permiso (403), error de red.
> - `explainComposioError(error)` en `src/lib/errors.ts` traduce 401, 403, 429, 5xx y los fallos de red a un mensaje con el siguiente paso. Sirve también al panel y a los bloques.
> - Si la prueba falla con 401, se restaura la clave anterior (si la había). Ningún mensaje ni registro incluye la clave.
>
> **Pregunta abierta:** si la prueba falla por un error de red o 5xx, ¿se guarda la clave igualmente? Propongo guardarla solo en esos casos (no es culpa de la clave) y descartarla siempre ante 401 o 403.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] Guardar una clave ejecuta la prueba y muestra el resultado junto al campo.
> - [ ] Una clave con formato imposible (vacía tras recortar, con espacios internos) no se guarda.
> - [ ] Los errores 401, 403 y 429 muestran un mensaje con el siguiente paso.
> - [ ] Ningún mensaje ni log contiene la clave.
> - [ ] Tras un 401 la clave anterior, si existía, sigue guardada y funcionando.
> - [ ] El resultado de la prueba se ve en la fila de la clave y desaparece al volver a editar el campo.
> - [ ] Tests de `checkKeyShape` y `explainComposioError` con respuestas 401, 403, 429 y 5xx simuladas.

## Plan / Tareas

> [!abstract] Pasos
> <!-- Pasos de implementación, en orden. -->
>
> - [ ] Escribir `checkKeyShape` con sus tests (`test/settings-mapping.test.ts` o un archivo nuevo).
> - [ ] Escribir `explainComposioError` en `src/lib/errors.ts` y sus tests con `ComposioError` de distintos códigos.
> - [ ] Encadenar la prueba al guardado: `setProjectApiKey` (`main.ts:664-691`) o `save()` (`settings.ts:312-331`), con restauración de la clave anterior si falla.
> - [ ] Mostrar el estado en línea en `renderKeyRow` reutilizando `is-ok` e `is-error`.
> - [ ] Revisar que ningún `Notice` ni mensaje incluya la clave (`settings.ts:317`, `:329`).
> - [ ] Decidir la pregunta abierta con Jorge y documentarla en [[Panel y uso]].

## Verificación

> [!success] Antes de cerrar
> - [ ] Tests pasan
> - [ ] Build OK
> - [ ] Probado en Obsidian
> - [ ] Docs / changelog actualizados
> - [ ] Revisión de seguridad (si aplica)

## Documentación / Enlaces

> [!note] Enlaces
> **Depende de:** [[Validar la URL base y el enlace de conexión]]
>
> - Composio: [autenticación y tipos de clave](https://docs.composio.dev/reference/authenticating-to-composio)
> - Obsidian: [`requestUrl`](https://docs.obsidian.md/Reference/TypeScript+API/requestUrl)
> - Relacionadas: [[Soportar claves de proyecto con permisos acotados]] (el 403 debe nombrar el permiso que falta) y [[Asistente de primera vez y tarjeta de seguridad]] (usa esta prueba en su paso 2).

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
