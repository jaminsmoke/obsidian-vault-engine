---
estado: Por hacer
prioridad: Media
area: Workflows
tipo: Mejora
esfuerzo: M
orden: 280
creado: 2026-12-08
depende_de:
  - "[[Workspace - contenido progresivo desde el árbol]]"
  - "[[Work page - página de herramienta con workflows]]"
propuesta: P25
origen: Seguimiento «+» workspace 0.5.24
cssclasses:
  - backlog
---

# Workspace: crear work page desde el árbol

> [!note] Arranque 2026-12-08
> Tras [[Workspace - contenido progresivo desde el árbol|0.5.24]] el «+» del workspace solo crea `.workflow`. Falta poder crear una **work page** desde el mismo sitio, con el mismo criterio progresivo: archivo mínimo al crear; el resto (refs a flujos, Base, bloques) según lo que el usuario vaya metiendo.

## Contexto / Problema

> [!info] Situación actual
> - El «+» del workspace abre directo el modal de workflow.
> - El manifiesto admite `workpage` opcional; la vista `.workpage` (JSON o Markdown) ya existe.
> - No hay alta guiada de work page dentro del paquete; hay que crear el archivo a mano o copiar ejemplos.

## Por qué importa

> [!warning] Impacto
> Sin «+» → work page, el árbol deja a medias el paquete de herramienta: flujos sí, página de uso no. Crear la página vacía/mínima evita inventar contenido o Bases de más.

## Propuesta

> [!tip] Qué haremos
>
> ### Chooser en el «+» del workspace
> Al pulsar «+» en una carpeta `workspace`: elegir **Workflow** o **Work page** (mismo patrón que raíz → family/workspace).
>
> ### Work page mínima al crear
> - Modal de nombre → archivo `.workpage` en la carpeta del paquete.
> - Contenido **mínimo válido** (protocolo JSON vacío o casi: título + sin secciones/workflows, o el mínimo que exija el parser). Sin rellenar refs ni bloques “de demo”.
> - Actualizar `workspace.json` → `workpage` solo si aún no hay primario (o el apuntado no existe); si ya hay work page, el archivo nuevo es adicional y el manifiesto no se reescribe por defecto.
> - **No** crear `.base` ni workflows al crear la work page.
>
> ### Andamiaje progresivo (después de crear)
> | Qué hace el usuario | Qué se necesita |
> | --- | --- |
> | Work page recién creada | Solo el `.workpage` mínimo |
> | Añade ref a un workflow existente | Nada más (el flujo ya está en el paquete) |
> | Quiere un flujo que aún no existe | Usar el «+» → Workflow (o crearlo desde la página en un paso futuro) |
> | Publica / necesita filas | `.base` nativo cuando toque persistir (misma línea que P24) |
>
> Formato: reutilizar el dual JSON/Markdown ya decidido; al crear desde el árbol preferir **JSON mínimo** del protocolo (predecible para el plugin). Markdown vacío queda como opción abierta si aporta algo.

## Ideas abiertas

> [!question] Por decidir
> - ¿JSON mínimo vs Markdown en blanco al crear desde el árbol?
> - ¿Un workspace con varias work pages necesita lista en el manifiesto o basta un primario + descubrimiento?
> - ¿Desde la work page vacía, atajos para “enlazar workflow del paquete” en la misma entrega o en un ítem hermano?

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] «+» del workspace ofrece Workflow y Work page
> - [ ] Crear `.workpage` mínimo en el paquete, abrirlo, y ajustar manifiesto solo si falta el primario
> - [ ] No se crean Base ni workflows colaterales
> - [ ] Documentado el andamiaje progresivo de la work page
> - [ ] Tests del alta / naming
> - [ ] Probado en Obsidian
> - [ ] Sin JS/TS en el vault

## Plan / Tareas

> [!abstract] Pasos
>
> - [ ] Definir documento mínimo serializable (alineado con `serializeWorkpageDocument`)
> - [ ] Chooser en explorer + modal de nombre
> - [ ] `createWorkspaceWorkpage` + update opcional del manifiesto
> - [ ] Docs, tests, release
> - [ ] (Opcional) comando de paleta análogo al de workflow

## Verificación

> [!success] Antes de cerrar
> - [ ] Tests pasan
> - [ ] Build OK
> - [ ] Probado en Obsidian
> - [ ] Docs / changelog
> - [ ] Work page nueva no arrastra Base ni flujos inventados

## Documentación / Enlaces

> [!note] Enlaces
> [[Workspace - contenido progresivo desde el árbol]] · [[Work page - página de herramienta con workflows]] · [[Work page - elementos de página insertables]] · [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]]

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
