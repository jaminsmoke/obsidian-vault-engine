---
estado: Hecho
prioridad: Media
area: Workflows
tipo: Mejora
esfuerzo: M
orden: 490
creado: 2026-12-09
cerrado: 2026-12-09
depende_de:
  - "[[Nuevas integraciones de Dataview y Templater]]"
propuesta: P66
origen: P63; Templater está consentido pero no tiene adaptador
cssclasses:
  - backlog
---

# Crear notas con Templater desde workflows

## Contexto / Problema

> [!info] Situación actual
> Templater se detecta, se puede instalar y el usuario da su consentimiento, pero **no se usa**. El texto de consentimiento promete «crear notas con tus plantillas a partir de resultados de workflows» y hoy no existe ni adaptador ni nodo.
>
> La evaluación [[Documentación/Desarrollo/Backlog/Fichas/Evaluar Dataview y Templater frente a hacerlo nosotros|P55]] descartó clonar su lenguaje. Lo que falta es una integración estrecha con su API.

## Por qué importa

> [!warning] Impacto
> - Un workflow puede consultar o ejecutar una tool y terminar en una nota con la plantilla del usuario.
> - Templater aporta funciones, prompts y `<% ... %>` que una plantilla nativa simple no cubre.
> - Sin adaptador, el consentimiento de Templater es una promesa vacía.

## Propuesta

> [!tip] Qué haremos
> - Adaptador `src/integrations/templater.ts` sobre `app.plugins.plugins["templater-obsidian"].templater`.
> - Nodo `templater` con `template` (ruta), `folder?`, `name?` y `open?`.
> - Si la entrada es una lista, crear **una nota por elemento** y devolver las rutas; si es un objeto, una nota.
> - Leer la plantilla del vault, sustituir `{{item.*}}`, `{{input.*}}` y `{{data}}` (JSON) y pasarla a `create_new_note_from_template`.
> - Templater procesa después su propio `<% ... %>`.
> - Si falta el plugin, no hay opt-in o el template no existe: error local del nodo.
>
> ```yaml
> type: templater
> id: crear-nota
> template: "Plantillas/Reunión.md"
> folder: "Reuniones"
> name: "{{item.File}}"
> ```
>
> El MVP solo **crea** notas. Añadir, sobrescribir o abrir pestañas queda para otra ficha si aparece la necesidad.

> [!warning] Seguridad
> - La plantilla es del usuario y puede ejecutar JavaScript o comandos; exigir `integrations.templater` y documentar el riesgo.
> - **Escapar `<%` en los valores sustituidos** para que una respuesta de una tool no se interprete como código de Templater.
> - No aceptar una plantilla generada por una tool: solo una ruta del vault.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] `templater.ts` tiene test con una API simulada.
> - [x] El nodo parsea `template`, `folder`, `name` y `open`.
> - [x] Una entrada escalar crea una nota; una lista crea una por elemento.
> - [x] `{{item.*}}`, `{{input.*}}` y `{{data}}` se sustituyen en contenido y nombre.
> - [x] Los valores sustituidos escapan `<%`.
> - [x] Sin Templater/opt-in el error se queda en el nodo.
> - [x] Está documentado en `docs/workflows.md`.
> - [x] Probado con Templater 2.27 en una carpeta temporal.
> - [x] `bun test`, `bun run build` y `bun run lint` pasan.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Crear el adaptador defensivo y su test.
> - [x] Añadir interpolación de `{{item.*}}`/`{{data}}` reutilizable.
> - [x] Añadir el nodo al parser, la librería y el motor.
> - [x] Implementar el escape de `<%` y probarlo.
> - [x] Probar en Obsidian con una plantilla real en una carpeta temporal.
> - [x] Documentar y publicar.

## Verificación

> [!success] Antes de cerrar
> - [x] Un workflow con una lista crea una nota por fila.
> - [x] La nota conserva el contenido de la plantilla y los valores esperados.
> - [x] Sin consentimiento no se crea nada.
> - [x] Build, lint y tests en verde.
> - [x] Release 0.5.54 publicada.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Backlog/Fichas/Nuevas integraciones de Dataview y Templater|P63]] — revisión padre.
> - [[Documentación/Desarrollo/Backlog/Fichas/Evaluar Dataview y Templater frente a hacerlo nosotros|P55]] — por qué no clonar Templater.
> - [[Documentación/Desarrollo/Backlog/Fichas/Adaptadores de Dataview y Templater|P53]] — adaptador previo.
> - API: `app.plugins.plugins["templater-obsidian"].templater.create_new_note_from_template(TFile | string, folder?, filename?, open?)`.
> - [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]].

## Implementación

> [!example]- Cierre 2026-12-09 — 0.5.54
> **Adaptador.** `src/integrations/templater.ts` lee la plantilla del vault, sustituye `{{item.*}}`, `{{input.*}}` y `{{data}}` y llama a `create_new_note_from_template` conservando el `this` de Templater. Exige `integrations.templater` y el plugin habilitado; los errores se quedan en el nodo.
>
> **Nodo.** `templater` en tipos, parser, librería y motor. Si la entrada es un array (o viene de un `for`), crea una nota por elemento; si es un objeto, una. `folder` y `name` también interpolan. Solo crea notas.
>
> **Seguridad.** Los valores sustituidos en el contenido escapan `<%` (`&lt;%`) para que una respuesta de una tool no se ejecute como plantilla. El nombre/folder no pasan por Templater, así que no se escapan.
>
> **Prueba real con Templater 2.27.** Workflow con dos elementos → dos notas:
>
> ```text
> TMP-Templater/Notas/Alfa.md
> TMP-Templater/Notas/Beta.md
> ```
>
> Contenido de Alfa: `# Alfa`, `Valor: Hoy`, `Origen: Alfa` (resuelto por `<% tp.file.title %>`) y el JSON de `{{data}}`. El nodo `crear` terminó `done` con `count: 2` y devolvió ambas rutas.
>
> **Verificación global.** 650 pass, 0 fail, 2 226 expectativas, 77 archivos. Build y lint en verde. `main.js` 492.9 kb.
