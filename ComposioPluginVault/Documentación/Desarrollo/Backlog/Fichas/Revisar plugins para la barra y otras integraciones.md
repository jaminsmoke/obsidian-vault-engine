---
estado: Hecho
prioridad: Media
area: Panel
tipo: Investigación
esfuerzo: S
orden: 500
creado: 2026-12-09
cerrado: 2026-12-09
depende_de:
  - "[[Document bar con más acciones de edición]]"
propuesta: P68
origen: La document bar es propia y básica; revisar plugins que la sustituyan o complementen
cssclasses:
  - backlog
---

# Revisar plugins para la barra y otras integraciones

> [!success] Revisión 2026-12-09
> **No conviene sustituir nuestra barra por una dependencia dura.** La barra propia son ~217 LOC y cubre el caso por defecto. Lo que sí falta es **hacerla opcional** y **exponer comandos por tipo de marco** para que Editing Toolbar, QuickAdd, Commander o el toolbar móvil la complementen. El resto de candidatos no aporta una integración de código clara.

## Contexto / Problema

> [!info] Situación actual
> `src/modules/documents/insertion/document-bar.ts` monta una barra sticky en notas Markdown en modo source. Casi todo son comandos core de Obsidian (`editor:toggle-bold`, etc.) más un botón propio para insertar un marco Composio.
>
> Solo hay un comando genérico `insert-frame`: el usuario elige tool y luego tipo. Un toolbar externo no puede ofrecer botones como «Insertar tabla» o «Insertar formulario» sin pasar por el diálogo completo.

## Auditoría de candidatos

| Plugin | Estado | Encaje | Decisión |
| --- | --- | --- | --- |
| **Editing Toolbar** (`PKM-er/obsidian-editing-toolbar`) | ~1.6k estrellas, activo, 3.x, MPL-2.0; 175 issues abiertos; iconos/submenús de comandos personalizados; IA y sync opcionales | Puede ser la barra principal del usuario y añadir nuestros comandos | **Complementar**, no depender. Nuestra barra opcional + comandos. |
| cMenu | Sin mantenimiento desde hace años | Es el origen de Editing Toolbar | Rechazado. |
| Advanced Toolbar | Solo móvil y archivado | No cubre escritorio | Rechazado. |
| Text Toolbar | Último cambio en 2022 | Solapamiento mínimo | Rechazado. |
| **QuickAdd** | Muy usado; macros y captura que pueden ejecutar comandos | Lanzar «Insertar marco» desde un macro | Sin código: comandos + docs. |
| **Commander** | Coloca comandos en ribbon/status bar | Acceso directo a nuestros comandos | Sin código: comandos + docs. |
| **Advanced URI** | Deep links a comandos | Automatización externa (Stream Deck, scripts) | Sin código: funciona cuando existan comandos. |
| **Meta Bind** | Inputs y botones nativos sobre frontmatter | No puede ejecutar tools de Composio | No sustituye nuestros formularios. |
| **Modal Forms** | Constructor de formularios | Tampoco ejecuta tools | No sustituye nuestro `form`. |
| **Tasks** | Consultas y gestión de tareas | Se solapa con `TASK` de Dataview | No ahora. |
| **Datacore** | Sucesor experimental de Dataview | API no estable | Vigilar, no integrar. |

## Decisión

> [!tip] Qué haremos
> - Mantener la barra propia como opción por defecto, con un ajuste para **ocultarla**.
> - Registrar **un comando por tipo de marco** (`table`, `list`, `form`, `value`, `fields`, `actions`, `button`, `chart`, `timeline`) que preseleccione el tipo y pida solo la tool.
> - Documentar cómo añadir esos comandos a Editing Toolbar, QuickAdd, Commander o el toolbar móvil.
> - No pedir consentimiento ni instalar ninguno de estos plugins: son composición por comandos, no integración de API.
>
> La implementación vive en [[Documentación/Desarrollo/Backlog/Fichas/Barra de documento opcional y comandos por marco|P69]].

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Auditoría de plugins de barra y composición completada.
> - [x] Decisión: complementar por comandos, no sustituir con dependencia.
> - [x] Ficha P69 creada con alcance y release.
> - [x] Sin cambios de código en la revisión.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Revisar la barra actual y sus comandos.
> - [x] Comparar candidatos reales y su mantenimiento.
> - [x] Decidir el enfoque de composición.
> - [x] Crear P69.

## Verificación

> [!success] Antes de cerrar
> - [x] Cada candidato tiene una decisión explícita.
> - [x] No se añade una dependencia opcional nueva sin necesidad.
> - [x] P69 tiene criterios y verificación propios.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Backlog/Fichas/Barra de documento opcional y comandos por marco|P69]] — implementación.
> - [[Documentación/Desarrollo/Backlog/Fichas/Document bar con más acciones de edición|P35]] — barra actual.
> - [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]].

## Implementación

> [!example]- Cierre 2026-12-09
> Revisión hecha sin cambios de código. Se aprueba P69: ajuste para ocultar la barra y comandos por tipo de marco; los plugins externos se usan por composición de comandos. **P69 implementada y publicada en 0.5.55.**
>
> **P70 cambia la decisión:** Editing Toolbar pasa a dependencia obligatoria y se retira la barra propia; el enfoque de composición por comandos se mantiene dentro de su submenú Composio.
