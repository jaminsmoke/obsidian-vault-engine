---
estado: Por hacer
prioridad: Media
area: Seguridad
tipo: Seguridad
esfuerzo: M
orden: 100
creado: 2026-12-08
depende_de: []
propuesta: P7
origen: Revisión seguridad Composio 2026-12-08
cssclasses:
  - backlog
---

# Modo seguro para bloques en notas no confiables

## Contexto / Problema

> [!info] Situación actual
> Los bloques `value`, `fields`, `list` y `table`, y el código inline `composio: tool=…`, ejecutan tools de **lectura** al renderizar la nota, sin clic y sin confirmación, con la cuenta indicada en `account=` (`src/main.ts:89-115`, `:176-235`, `src/blocks/base.ts:129-228`). Un bloque de escritura puede desactivar la confirmación con `confirm: false` (`src/blocks/base.ts:1298-1310`).
>
> **Hoy en el código**
> - Los procesadores de bloque se registran en `src/main.ts:89-115` (`composio` y `composio-workflow`) y el código inline en `:176-235`. Cada bloque de lectura llama a `loadValue`, `loadList` o `loadFields` al montarse (`src/blocks/base.ts:129`, `:168`, `:293`).
> - `confirm: false` se respeta en la ejecución de acciones (`base.ts:1298-1310`). El ajuste global `allowWriteActions` sí protege y no se puede cambiar desde una nota (`base.ts:953`, `:1279`, `:1325`).
> - Un bloque `type: view` de workflow solo localiza el Canvas al cargar y ejecuta con un clic (`src/workflows/ui/card.ts:44`, `:97-110`), así que los workflows ya son manuales.

## Por qué importa

> [!warning] Impacto
> Una nota ajena (plantilla descargada, bóveda compartida, contenido pegado, o nota escrita por un agente sobre la bóveda) puede leer correo, Drive o GitHub del usuario al abrirla. Con `format: image` se carga una URL del resultado (`src/main.ts:203-218`), que podría ser un píxel de seguimiento. Son los puntos S4 y S5 de la revisión.

## Propuesta

> [!tip] Qué haremos
> - Ajuste «bloques de lectura solo manuales», o lista de carpetas de confianza: fuera de ellas, las lecturas esperan a un clic.
> - Ignorar `confirm: false` salvo que haya un ajuste global explícito que lo permita.
> - No cargar imágenes de dominios arbitrarios sin permiso previo.
>
> **Diseño propuesto**
> - Ajuste `modoSeguro` con carpetas de confianza (`carpetasConfiables: string[]`). Fuera de ellas, `setupRoot()` (`base.ts:81`) y el procesador inline (`main.ts:176-235`) pintan un marcador con el botón «Cargar» en lugar de llamar a Composio. `ctx.sourcePath` da la nota de origen.
> - La confianza solo se decide en Ajustes y nunca desde el contenido de la nota (si no, una nota ajena se declararía de confianza a sí misma).
> - `confirm: false` solo se respeta si hay un ajuste global que lo permita (`base.ts:1299`).
> - `format: image` con URL externa muestra un marcador y pide permiso por dominio antes de cargarla (`main.ts:203-218`).
>
> **Pregunta abierta:** ¿el modo seguro viene activado por defecto? Activarlo protege a los usuarios nuevos, pero cambia el comportamiento de las notas actuales (por ejemplo los paneles de tu vault, que dejarían de cargar solos fuera de una carpeta de confianza). Propongo activarlo en instalaciones nuevas y dejar las existentes como están.
>
> **Pregunta abierta:** ¿las carpetas de confianza usan rutas o también etiquetas? Propongo solo rutas: son más difíciles de manipular desde una nota.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] Con el modo seguro activo, abrir una nota con bloques `composio` no lanza ninguna llamada hasta pulsar «Cargar».
> - [ ] Un bloque con `confirm: false` sigue pidiendo confirmación si el ajuste global no lo permite.
> - [ ] `format: image` con una URL externa muestra un aviso o un marcador en lugar de cargarla.
> - [ ] Los workflows siguen siendo solo de lectura.
> - [ ] Las carpetas de confianza solo se configuran en Ajustes y ningún contenido de nota puede alterarlas (test).
> - [ ] Con el modo seguro desactivado, el comportamiento es idéntico al actual.
> - [ ] Un bloque inline y un bloque de código se comportan igual en una carpeta no confiable.

## Plan / Tareas

> [!abstract] Pasos
> <!-- Pasos de implementación, en orden. -->
>
> - [ ] Añadir `modoSeguro` y `carpetasConfiables` a los ajustes y una fila en Ajustes (`settings.ts`).
> - [ ] Crear `isTrusted(path)` en `main.ts` y una prueba con rutas de ejemplo (incluyendo `..` y mayúsculas).
> - [ ] Interceptar la carga automática en `setupRoot()` y en el procesador inline, con un marcador «Cargar».
> - [ ] Limitar `confirm: false` en `executeAction` (`base.ts:1299`).
> - [ ] Marcar y pedir permiso para las imágenes externas (`main.ts:203-218`).
> - [ ] Comprobar que los workflows siguen siendo manuales y añadir un test.
> - [ ] Resolver las preguntas abiertas y documentar en [[Seguridad]] y [[Panel y uso]].

## Verificación

> [!success] Antes de cerrar
> - [ ] Tests pasan
> - [ ] Build OK
> - [ ] Probado en Obsidian
> - [ ] Docs / changelog actualizados
> - [ ] Revisión de seguridad (si aplica)

## Documentación / Enlaces

> [!note] Enlaces
> - Obsidian: [`registerMarkdownCodeBlockProcessor`](https://docs.obsidian.md/Reference/TypeScript+API/Plugin/registerMarkdownCodeBlockProcessor) y [`MarkdownPostProcessorContext`](https://docs.obsidian.md/Reference/TypeScript+API/MarkdownPostProcessorContext)
> - [[Seguridad]] y [[Refresco y caché]]
> - Relacionadas: [[Imponer límites de toolkits y escritura en el servidor]] y [[Registrar un log de ejecuciones en memoria]] (permite ver qué lanzó una nota).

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
