---
estado: Por hacer
prioridad: Media
area: Workflows
tipo: Mejora
esfuerzo: M
orden: 270
creado: 2026-12-08
depende_de:
  - "[[Workspace - activación y creación desde el árbol]]"
propuesta: P24
origen: Prueba tree 0.5.23 · family GitHub vacía
cssclasses:
  - backlog
---

# Workspace: contenido progresivo desde el árbol

> [!note] Arranque 2026-12-08
> Tras [[Workspace - activación y creación desde el árbol|0.5.23]] hay «+» en raíz y family, pero **no** en el workspace. El usuario necesita seguir armando el paquete desde el árbol: primer/otro workflow, y más adelante solo lo que el contenido exija (datos, work page…), sin inventar archivos de más.

## Contexto / Problema

> [!info] Situación actual
> - Crear workspace ya deja `workspace.json` + un `Flujo.workflow` mínimo (nodo `start`).
> - Una *family* puede quedar vacía (probado: `Workspaces/GitHub/`).
> - El «+» del explorador no aparece en carpetas `workspace`; no hay forma guiada de añadir otro `.workflow` ni de decidir el siguiente artefacto.
> - La publicación ya sabe escribir filas en un `.base` del paquete; el manifiesto admite `base` y `workpage` opcionales. No está cerrado *cuándo* crearlos ni si hace falta un formato propio además de `.base`.

## Por qué importa

> [!warning] Impacto
> Sin «+» en el workspace, el árbol guía solo hasta la carpeta del paquete. El resto (más flujos, datos, página) queda a mano o en la paleta, y es fácil crear bases/páginas vacías que nadie usa.

## Propuesta

> [!tip] Qué haremos
>
> ### 1. «+» en el workspace (entregable inmediato)
> - Botón «+» en carpetas con rol `workspace` (mismo patrón que raíz/family).
> - Acción principal: **crear un `.workflow`** en esa carpeta (nombre vía modal), abrirlo, y si el manifiesto aún no apunta a ninguno válido, actualizar `workflow`.
> - Si ya hay workflows, el nuevo archivo es un flujo adicional; el manifiesto sigue apuntando al primario salvo que el usuario elija otro (decidir en implementación: no reescribir el primario por defecto).
>
> ### 2. Andamiaje progresivo (contrato, sin sobrecrear)
> | Qué hace el usuario | Qué se crea |
> | --- | --- |
> | Workspace nuevo | Manifiesto + un `.workflow` mínimo (ya en 0.5.23) |
> | «+» → otro workflow | Solo otro `.workflow` (canvas vacío o con `start`+id; alinear con el mínimo actual) |
> | Flujo sin tools / sin publicar | Nada más |
> | Primera publicación o nodo que necesite filas | Asegurar un `.base` del paquete (preferencia: **Base nativa de Obsidian** + columnas/protocolo Composio que ya usamos; no inventar extensión hasta que `.base` se quede corto) |
> | Work page | Solo cuando el usuario la pida (otro ítem o segunda fase del chooser) |
>
> ### 3. Mejoras de diseño respecto a la idea inicial
> - El «+» del workspace puede empezar como **solo workflow**; si crece, pasar a un chooser corto (workflow / work page / base) en lugar de un menú enorme.
> - **No** crear `.base` al crear el workspace ni al añadir un workflow vacío: la Base aparece cuando hay algo que persistir.
> - Formato de datos: **default = `.base` nativo** con plantilla/protocolo nuestro; formato propio solo si aparece un requisito que Bases no cubra (abrir pregunta en la ficha, no bloquear el «+»).
> - Family vacía sigue válida; el «+» de family crea workspace, el de workspace crea contenido.

## Ideas abiertas

> [!question] Por decidir en el ítem
> - ¿El workflow nuevo lleva solo `start` o canvas totalmente vacío? (Hoy el creador de paquete mete `start` + id; conviene el mismo mínimo para poder localizarlo.)
> - ¿Chooser en el «+» del workspace desde el día 1, o solo «Nuevo workflow» y el resto en un paso siguiente?
> - ¿Un workspace con varios `.workflow` necesita lista en el manifiesto, o basta un primario + descubrimiento por carpeta?
> - ¿Cuándo exactamente se materializa el `.base` (primera publicación, primer nodo tool, comando explícito)?

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] «+» visible en carpetas `workspace` con Workspaces activo
> - [ ] Crear workflow adicional (o el primero si faltara) desde ese «+», con modal y apertura del archivo
> - [ ] Documentado el andamiaje progresivo (qué se crea y qué no)
> - [ ] Decisión escrita: `.base` nativo vs formato propio (aunque sea «aplazamos formato propio»)
> - [ ] Tests del alta de workflow en paquete / manifiesto
> - [ ] Probado en Obsidian
> - [ ] Sin JS/TS en el vault

## Plan / Tareas

> [!abstract] Pasos
>
> - [ ] Extender explorer: `wantsAdd` también para `role === "workspace"`
> - [ ] Modal + `createWorkspaceWorkflow` (archivo + opcional update de manifiesto)
> - [ ] Cerrar contrato de datos (`.base` primero) en docs / esta ficha
> - [ ] Tests, docs, release
> - [ ] (Opcional / siguiente) chooser con work page o «crear Base»

## Verificación

> [!success] Antes de cerrar
> - [ ] Tests pasan
> - [ ] Build OK
> - [ ] Probado en Obsidian («+» en Ejemplo y en un workspace nuevo)
> - [ ] Docs / changelog
> - [ ] No se crean `.base`/`.workpage` solo por pulsar «+» → workflow

## Documentación / Enlaces

> [!note] Enlaces
> [[Workspace - activación y creación desde el árbol]] · [[Workspace - paquete de herramienta]] · [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]]
>
> Family de prueba vacía: `Workspaces/GitHub/` · ejemplo con flujo: `Workspaces/Ejemplo/`

## Implementación

> [!example]- Rellenar al terminar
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
