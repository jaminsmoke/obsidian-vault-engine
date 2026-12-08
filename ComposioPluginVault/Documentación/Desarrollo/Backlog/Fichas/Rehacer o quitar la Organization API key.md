---
estado: Por hacer
prioridad: Media
area: Seguridad
tipo: Seguridad
esfuerzo: M
orden: 110
creado: 2026-12-08
depende_de: []
propuesta: P6
origen: Revisión seguridad Composio 2026-12-08
cssclasses:
  - backlog
---

# Rehacer o quitar la Organization API key

## Contexto / Problema

> [!info] Situación actual
> Ajustes pide una **Organization API key** opcional para «descubrir proyectos» (`src/ui/settings.ts:113-128`, `:462-481`, `src/api/composio.ts:194-200`). El desplegable «Proyecto» es solo una etiqueta: no cambia la clave de proyecto en uso (`src/ui/settings.ts:122-127`).
>
> **Hoy en el código**
> - `listProjects()` usa `GET /org/owner/project/list?limit=50` con la cabecera `x-org-api-key` (`src/api/composio.ts:194-200`, `:188-192`) y es lo único para lo que sirve la clave de organización.
> - Ajustes guarda la clave igual de cifrada (`src/main.ts:693-712`) y la usa para «Descubrir» proyectos (`src/ui/settings.ts:113-128`, `:462-481`). El resultado solo rellena una etiqueta: la clave de proyecto en uso no cambia (`settings.ts:122-127`).
> - El README afirma lo contrario de lo que dice la documentación de Composio (`README.md:84`, `README.es.md:84`).

## Por qué importa

> [!warning] Impacto
> La org key alcanza **todos los proyectos** de la organización, más que la clave de proyecto, y hoy no aporta nada práctico. El README afirma que «the org key cannot read the full project key», pero la doc de Composio dice que `GET /org/owner/project/{id}` devuelve el proyecto «including its API keys». Es el punto S6 de la revisión.

## Propuesta

> [!tip] Qué haremos
> - Primero **verificar** con una org key real si el detalle de proyecto devuelve la clave. No pegar la clave en notas ni en el chat.
> - Si no aporta: quitar el campo de Ajustes y corregir el README.
> - Si se quiere un selector real: usar la org key de forma temporal, sin guardarla, para listar y elegir un proyecto, guardar una clave de ese proyecto y descartar la org key.
>
> **Diseño propuesto**
> - **Paso 0, verificación.** Con una clave de organización real, en local y sin pegarla en notas ni en el chat (variable de entorno), llamar a `GET /org/owner/project/{id}` y comprobar solo si la respuesta trae un campo de clave de API. No imprimir el valor. Anotar el resultado en la ficha.
> - **Opción A (propuesta): quitar.** Eliminar `orgApiKey` y `orgApiKeyEncrypted` de los ajustes, las filas «Organization API key» y «Proyecto», `listProjects` y `orgHeaders`; borrar el valor cifrado de `data.json` en la migración; corregir `README.md` y `README.es.md`.
> - **Opción B: selector real.** Usar la clave de organización solo de forma temporal (sin persistirla) para listar proyectos, guardar la clave del proyecto elegido y descartar la de organización.
>
> **Pregunta abierta:** ¿se quita la clave de organización (A) o se construye un selector de proyecto real (B)? Recomiendo A salvo que quieras cambiar de proyecto sin pegar claves; en ese caso la vía [[Prototipo de OAuth con Composio Connect]] cubre mejor el «espacio personal».

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] Queda documentado si la org key puede leer claves de proyecto.
> - [ ] El README no contiene afirmaciones no verificadas.
> - [ ] Si se mantiene, el selector cambia de verdad el proyecto conectado y la org key no se persiste.
> - [ ] El README (en inglés y en español) solo afirma lo que se ha comprobado con una clave real.
> - [ ] Una instalación con `orgApiKeyEncrypted` guardado se actualiza sin errores y el valor desaparece de `data.json` (si se elige quitar).

## Plan / Tareas

> [!abstract] Pasos
> <!-- Pasos de implementación, en orden. -->
>
> - [ ] Pedir a Jorge que ejecute la comprobación del paso 0 con su clave de organización y anotar el resultado (sin valores secretos).
> - [ ] Resolver la pregunta A o B.
> - [ ] Si A: quitar la clave, filas, `listProjects` y `orgHeaders` (`composio.ts:188-200`, `settings.ts:113-128`, `:462-481`, `main.ts:693-712`) y añadir la limpieza de `data.json` a `loadSettings` (`main.ts:611-653`).
> - [ ] Si B: diseñar el flujo temporal (no persistir la clave) y la elección de proyecto con confirmación.
> - [ ] Corregir `README.md:84` y `README.es.md:84` y revisar `Seguridad`.
> - [ ] Ajustar los tests que mencionen la clave de organización.

## Verificación

> [!success] Antes de cerrar
> - [ ] Tests pasan
> - [ ] Build OK
> - [ ] Probado en Obsidian
> - [ ] Docs / changelog actualizados
> - [ ] Revisión de seguridad (si aplica)

## Documentación / Enlaces

> [!note] Enlaces
> - [Projects](https://docs.composio.dev/docs/projects)
> - [Tipos de clave](https://docs.composio.dev/reference/authenticating-to-composio)
>
> - Composio: [proyectos y organizaciones](https://docs.composio.dev/docs/projects) y [tipos de clave](https://docs.composio.dev/reference/authenticating-to-composio)
> - [[Seguridad]]
> - Relacionadas: [[Migrar el almacén de claves a SecretStorage de Obsidian]] (decide si hay que migrar esta clave) y [[Prototipo de OAuth con Composio Connect]].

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
