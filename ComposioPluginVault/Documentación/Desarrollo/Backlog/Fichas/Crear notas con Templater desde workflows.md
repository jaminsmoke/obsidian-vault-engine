---
estado: Por hacer
prioridad: Media
area: Workflows
tipo: Mejora
esfuerzo: M
orden: 490
creado: 2026-12-09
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
> - [ ] `templater.ts` tiene test con una API simulada.
> - [ ] El nodo parsea `template`, `folder`, `name` y `open`.
> - [ ] Una entrada escalar crea una nota; una lista crea una por elemento.
> - [ ] `{{item.*}}`, `{{input.*}}` y `{{data}}` se sustituyen en contenido y nombre.
> - [ ] Los valores sustituidos escapan `<%`.
> - [ ] Sin Templater/opt-in el error se queda en el nodo.
> - [ ] Está documentado en `docs/workflows.md`.
> - [ ] Probado con Templater 2.27 en una carpeta temporal.
> - [ ] `bun test`, `bun run build` y `bun run lint` pasan.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Crear el adaptador defensivo y su test.
> - [ ] Añadir interpolación de `{{item.*}}`/`{{data}}` reutilizable.
> - [ ] Añadir el nodo al parser, la librería y el motor.
> - [ ] Implementar el escape de `<%` y probarlo.
> - [ ] Probar en Obsidian con una plantilla real en una carpeta temporal.
> - [ ] Documentar y publicar.

## Verificación

> [!success] Antes de cerrar
> - [ ] Un workflow Dataview → Templater crea una nota por fila.
> - [ ] La nota conserva el contenido de la plantilla y los valores esperados.
> - [ ] Sin consentimiento no se crea nada.
> - [ ] Build, lint y tests en verde.
> - [ ] Release 0.5.54 publicada.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Backlog/Fichas/Nuevas integraciones de Dataview y Templater|P63]] — revisión padre.
> - [[Documentación/Desarrollo/Backlog/Fichas/Evaluar Dataview y Templater frente a hacerlo nosotros|P55]] — por qué no clonar Templater.
> - [[Documentación/Desarrollo/Backlog/Fichas/Adaptadores de Dataview y Templater|P53]] — adaptador previo.
> - API: `app.plugins.plugins["templater-obsidian"].templater.create_new_note_from_template(TFile | string, folder?, filename?, open?)`.
> - [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]].

## Implementación

> [!example]- Rellenar al terminar
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
