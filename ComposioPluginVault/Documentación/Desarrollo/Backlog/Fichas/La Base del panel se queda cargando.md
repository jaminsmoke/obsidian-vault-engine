---
estado: Hecho
prioridad: Media
area: Workflows
tipo: Bug
esfuerzo: S
orden: 25
creado: 2026-12-08
depende_de: []
propuesta:
origen: Prueba de Parametrizar workflows desde las notas (2026-12-08)
cssclasses:
  - backlog
---

# La Base del panel se queda cargando

## Contexto / Problema

> [!info] Situación al reportar
> Al publicar desde el panel, la Base incrustada terminaba con un `div.bases-table-container.is-loading` vacío que no se resolvía nunca. Se reproducía en [[Paneles/Repositorios sin actividad|el panel legado]] (entonces ligado al demo con Base; hoy el panel solo ilustra `type: view`).
>
> **Hoy en el código**
> - Obsidian mantiene vivas dos copias del mismo bloque: la del editor (aunque la nota esté en lectura) y la de la vista de lectura. Cada una crea su `WorkflowCard` y su `WorkflowBaseEmbed` (`src/modules/workspaces/workflows/ui/card/card/base-embed.ts`).
> - `WorkflowBaseEmbed.show()` rehace el render con `MarkdownRenderer.render` cada vez que cambia `publishedAt`. La copia oculta también lo intenta, pero una Base no carga mientras su contenedor no se ve: queda en `is-loading` para siempre y vacía (0 hijos).
> - Reproducido el 2026-12-08: abrir el panel, alternar edición y lectura, ejecutar el workflow de 30 días y contar `.bases-table-container.is-loading` → 1. La copia visible sí cargaba («32 resultados»).
>
> **Descartado en la revisión**: Obsidian estaba a 0 % de CPU (mismo tiempo de CPU en 20 s), sin `setTimeout`, `setInterval` ni `requestAnimationFrame` programados en 6 s, sin mutaciones del DOM en 4 s y sin escrituras de `workspace.json`, `data.json` ni las cachés. El trabajo colgado era ese contenedor, no un sondeo del plugin.

## Por qué importa

> [!warning] Impacto
> Un panel deja la interfaz en estado de carga permanente: el contenedor vacío parece que el plugin sigue trabajando y la Base del panel no se actualiza a la vista. Además malgasta un render de Base por copia oculta en cada publicación.

## Propuesta

> [!tip] Qué haremos
> No pintar la Base en una copia no visible (`!isConnected` o `offsetParent === null`). La copia visible se pinta al mostrarse, porque Obsidian vuelve a crear la tarjeta cuando la nota aparece.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Tras publicar, la copia visible del panel muestra su Base con los resultados.
> - [x] No queda ningún `.bases-table-container.is-loading` tras la publicación.
> - [x] La copia oculta no lanza el render de la Base.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Reproducir el estado con dos copias del bloque (edición y lectura) y contar los contenedores en carga.
> - [x] Añadir la comprobación de visibilidad en `WorkflowBaseEmbed.show()`.
> - [x] Compilar, recargar y repetir la publicación: 0 contenedores en carga y la Base con sus resultados.
> - [x] Comprobar que el proceso queda en reposo (CPU, temporizadores y DOM).

## Verificación

> [!success] Antes de cerrar
> - [x] Tests pasan
> - [x] Build OK
> - [x] Probado en Obsidian
> - [x] Docs / changelog actualizados
> - [ ] Revisión de seguridad (si aplica)

## Documentación / Enlaces

> [!note] Enlaces
> - Relacionadas: [[Parametrizar workflows desde las notas]] (la prueba que lo destapó) y [[Panel y uso]].
> - Obsidian: [`MarkdownRenderer`](https://docs.obsidian.md/Reference/TypeScript+API/MarkdownRenderer) y [`Component`](https://docs.obsidian.md/Reference/TypeScript+API/Component)

## Implementación

> [!example]- Implementado en 0.5.6 (build local)
> ### Resumen de lo implementado
> `WorkflowBaseEmbed.show()` sale antes de tocar el estado si el host no está conectado o no se ve (`offsetParent === null`). Así solo pinta la Base la copia visible del panel y desaparece el contenedor en carga de la copia oculta.
>
> ### Archivos / commits / PR
> - `src/modules/workspaces/workflows/ui/card/card/base-embed.ts`.
> - Prueba manual con el build instalado en la bóveda.
>
> ### Decisiones y desviaciones
> - Se descarta cualquier sondeo del plugin: CPU, temporizadores, DOM y ficheros estaban quietos. El contenedor colgado era el único resto.
> - La comprobación es de visibilidad, no de «modo lectura»: sirve también para pestañas en segundo plano.
>
> ### Pendiente / seguimiento
> - Publicar el arreglo en una versión de parche cuando se decida (0.5.7) para que llegue a las demás bóvedas.
>
> ### Fecha de cierre y versión
> 2026-12-08 · pendiente de tag (build local sobre 0.5.6)
