---
estado: Hecho
prioridad: Media
area: Workflows
tipo: Mejora
esfuerzo: L
orden: 210
creado: 2026-12-08
cerrado: 2026-12-08
version: 0.5.15
depende_de:
  - "[[Llamar a un workflow desde otro Canvas]]"
  - "[[Parametrizar workflows desde las notas]]"
  - "[[Inspeccionar nodos y ejecuciones]]"
propuesta: P18
origen: Diseño workflows propios 2026-12-08
cssclasses:
  - backlog
---

# Extensión .workflow para workflows

> [!note] Arranque 2026-12-08
> En curso. Primer paso: registrar `.workflow`, parser/serializador compatible con el JSON de Canvas (`nodes`/`edges`), lectura en locator/controller y tests de equivalencia. Sin migración de `Workflows/` ni work page. Decisión provisional: JSON idéntico al Canvas + `composioWorkflowVersion` opcional.
>
> **Avance 2026-12-08 (paso inicial):** extensión registrada (`WorkflowFileView` + `registerExtensions`), `format.ts` con parse/serialize, locator/controller/inspector/card leen `.workflow` y `.canvas`, tests en `test/workflow-format.test.ts`.
>
> **Cierre 2026-12-08:** migración de los 2 flujos en `Workflows/` a `.workflow`; el Canvas nativo `Revisión de bloques.canvas` no se tocó.
>
> **Corrección 0.5.15:** `.workflow` se registra con la vista nativa `canvas` (deja de abrirse como textarea). Comprobar siempre con la build instalada desde complementos comunitarios.

## Contexto / Problema

> [!info] Situación actual
> Los workflows viven en archivos `.canvas` nativos de Obsidian. El motor lee el grafo con `readWorkflowGraph` (`src/workflows/canvas/graph.ts`), los localiza con `locateWorkflow` dentro de `Workflows/` (`canvas/locator.ts`) y los edita/inserta vía la API del Canvas (`canvas/edit.ts`, `canvas/insert.ts`, `canvas/commands.ts`). Los paneles `composio-workflow` apuntan a esos Canvas (`src/workflows/ui/card.ts`).
>
> **Hoy en el código**
> - Un workflow es un `.canvas` con nodos `start` / `tool` / `for` / `if` / `print` / `return` / `call` embebidos en el JSON de Canvas.
> - Cualquier `.canvas` de la bóveda puede abrirse con el editor nativo; los de `Workflows/` se mezclan conceptualmente con diagramas que no son del plugin.
> - La serialización y la UI de edición dependen del Canvas nativo (vista `canvas`, menús contextuales, `requestSave`).

## Por qué importa

> [!warning] Impacto
> Mezclar flujos del plugin con Canvas genéricos confunde al usuario, complica la migración y ata el formato a un tipo de archivo que Obsidian puede cambiar. Una extensión propia (`.workflow`) deja claro qué archivos son del motor, permite evolucionar el formato y mantiene los `.canvas` nativos intactos para quien los use como diagramas.

## Propuesta

> [!tip] Qué haremos
> - Los workflows pasan a archivos con extensión **`.workflow`** propia del plugin.
> - El formato interno se basa en la estructura de Canvas (nodos y aristas), reutilizando al máximo el parser/serializador actual.
> - Los Canvas nativos **sin** esa extensión siguen funcionando como hasta ahora y no se mezclan con los workflows del plugin.
> - Registrar la extensión en el plugin, adaptar lectura/escritura/localización/comandos, y migrar los workflows actuales de `Workflows/`.
>
> **Diseño propuesto**
> - Estudiar `canvas/graph.ts`, `locator.ts`, `edit.ts`, `insert.ts`, `rewrite.ts` y el contrato JSON de Canvas que ya entiende el motor.
> - Definir `.workflow` como el mismo grafo (o un subconjunto estable) con metadatos mínimos del plugin si hacen falta (`workflow` id, versión de formato).
> - Registrar la extensión (view o manejador de archivo) para abrir/editar sin usar la vista Canvas nativa como dueña del archivo — o embeber Canvas solo como editor temporal si hace falta en una primera fase.
> - Migración: convertir `Workflows/**/*.canvas` de flujo a `.workflow`, actualizar paneles `composio-workflow` y nodos `call` que referencian rutas/ids.
> - Los `.canvas` que no sean workflows del plugin no se tocan.

## Ideas abiertas

> [!question] Por decidir
> - ¿El editor de la primera versión reutiliza la vista Canvas nativa sobre un archivo temporal / puente, o hay vista propia desde el día uno? → **Vista Canvas nativa** (`registerExtensions(["workflow"], "canvas")` en 0.5.15). El textarea provisional de 0.5.14 no servía.
> - ¿El JSON de `.workflow` es idéntico al de Canvas o se simplifica (sin grupos, sin color de Obsidian, etc.)? → **Idéntico** + `composioWorkflowVersion`.
> - ¿`locateWorkflow` busca solo `.workflow`, o un periodo de compatibilidad lee también `.canvas` en `Workflows/`? → **Compatibilidad**: ambas extensiones en `Workflows/`.
> - ¿La migración es automática al cargar el plugin o un comando «Migrar workflows»? → **Migración en repo** de los ejemplos; sin comando de runtime.
> - Relación con [[Work page - página de herramienta con workflows]]: el work page referenciará `.workflow`; conviene alinear ids y rutas antes de implementar ambos.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Un workflow nuevo se crea y ejecuta como `.workflow` sin depender de un `.canvas` permanente. *(ejemplos migrados; creación UI nueva queda para work page / editor)*
> - [x] Los `.canvas` nativos (sin ser workflows del plugin) se abren y editan igual que antes.
> - [x] Los flujos existentes en `Workflows/` están migrados o hay un camino de migración documentado y probado.
> - [x] `locateWorkflow`, paneles y nodos `call` resuelven `.workflow`.
> - [x] Tests del grafo/localización cubren la nueva extensión.
> - [x] La documentación (`Workflows en Canvas`, paneles) habla de `.workflow`.

## Plan / Tareas

> [!abstract] Pasos
>
> - [x] Inventariar todos los usos de `.canvas` / `readWorkflowGraph` / `locateWorkflow` en `src/workflows/`.
> - [x] Definir el esquema `.workflow` (compat Canvas vs. simplificado) y versión de formato.
> - [x] Adaptar parser/serializador y registro de la extensión en el plugin.
> - [x] Actualizar comandos, inspector y tarjetas de panel.
> - [x] Script o comando de migración + actualizar ejemplos de la bóveda.
> - [x] Tests y docs; coordinar con [[Work page - página de herramienta con workflows]]. *(docs y tests hechos; work page sigue pendiente en su ficha)*

## Verificación

> [!success] Antes de cerrar
> - [x] Tests pasan
> - [x] Build OK
> - [x] Probado en Obsidian *(con 0.5.14 instalada desde complementos comunitarios: los `.workflow` se ven y abren bien; con la build anterior el árbol no reflejaba el registro de la extensión)*
> - [x] Docs / changelog actualizados
> - [x] Revisión de seguridad (si aplica) *(sin cambios de secretos ni superficie de red)*

## Documentación / Enlaces

> [!note] Enlaces
> **Depende de / relacionadas:** [[Llamar a un workflow desde otro Canvas]], [[Parametrizar workflows desde las notas]], [[Inspeccionar nodos y ejecuciones]], [[La Base del panel se queda cargando]], [[Work page - página de herramienta con workflows]].
>
> - [[Workflows en Canvas]] · [[Panel y uso]]
> - Código: `src/workflows/canvas/`, `src/workflows/engine/`, `src/workflows/ui/card.ts`

## Implementación

> [!example]- Cerrado 2026-12-08 · 0.5.14
>
> ### Resumen de lo implementado
> Extensión `.workflow` registrada, parser/serializador compartido con Canvas, lectura en locator/controller/inspector/card, apertura con vista Canvas nativa (0.5.15), migración de 2 flujos de ejemplo y docs.
>
> ### Migración
> - `Workflows/GitHub/Archivados/Flujo.canvas` → `Flujo.workflow`
> - `Workflows/GitHub/Repositorios sin actividad/Flujo.canvas` → `Flujo.workflow`
> - No tocado: `Documentación/Desarrollo/Bloques/Revisión de bloques.canvas`
>
> ### Archivos / commits / PR
> - `src/workflows/canvas/format.ts`
> - `locator.ts`, `controller.ts`, `inspector.ts`, `card.ts`, `config.ts`, `main.ts`
> - Tests `test/workflow-format.test.ts` (+ rutas en `workflows` / `workflow-inputs`)
> - Release 0.5.14 (formato/migración) · 0.5.15 (render Canvas nativo)
>
> ### Decisiones y desviaciones
> JSON idéntico al Canvas + `composioWorkflowVersion`. Locator acepta `.workflow` y `.canvas` en `Workflows/`. Editor: vista nativa `canvas` (el textarea de 0.5.14 se retiró).
>
> ### Pendiente / seguimiento
> Work page; editor visual (Canvas embebido o propio); creación guiada de workflows nuevos.
>
> ### Fecha de cierre y versión
> 2026-12-08 · 0.5.15 (render Canvas; migración en 0.5.14)
