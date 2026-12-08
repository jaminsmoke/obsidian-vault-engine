---
estado: En curso
prioridad: Media
area: Workflows
tipo: Mejora
esfuerzo: L
orden: 240
creado: 2026-12-08
depende_de:
  - "[[Work page - página de herramienta con workflows]]"
  - "[[Work page V1 - bloques de presentación]]"
propuesta: P21
origen: Cierre work page V1 2026-12-08
cssclasses:
  - backlog
---

# Work page: elementos de página insertables

> [!note] Arranque 2026-12-08
> En curso. Corrección: **ambos gemelos usan `.workpage`**. La vista detecta JSON vs Markdown por el contenido. El gemelo Markdown añade bloques `composio` (fields/timeline) para ver diferencias reales frente al protocolo JSON (solo header/section/workflow).
>
> Pendiente tras comparar en Obsidian: nombre de las «piezas», inserción desde UI, y si nos quedamos con uno o dos formatos.

## Contexto / Problema

> [!info] Situación actual
> La work page V1 ya entiende **header**, **section** y **workflow** en JSON. El gemelo Markdown debe ser también `.workpage` (no `.md`) para abrir con la misma vista. Markdown puede embeber bloques `composio` de tools; JSON V1 no.
>
> Aún no hay un modelo de piezas **insertables** por el usuario, ni nombre estable (evitar confundir con bloques `composio` de tools ni con «layers»).

## Por qué importa

> [!warning] Impacto
> Sin piezas insertables y sin decisión de formato, cada mejora de presentación será ad hoc. Conviene cerrar la comparación de formatos con gemelos bien tipados antes de priorizar frente a monolitos u otros ítems.

## Propuesta

> [!tip] Qué haremos
> - Ambos formatos bajo extensión `.workpage` (detección por contenido).
> - Comparar en Obsidian: JSON tipado vs Markdown + bloques `composio` / `composio-workflow`.
> - Acordar nombre de piezas e inserción (comando/menú) en un paso posterior de esta ficha.
> - Sin TS/JS en el vault.

## Ideas abiertas

> [!question] Por decidir
> - Nombre definitivo de las piezas de página.
> - ¿Un formato o dos?
> - ¿Inserción desde la UI / paleta?
> - Prioridad relativa frente a monolitos, OAuth, etc.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Ambos gemelos usan `.workpage` y la vista los distingue.
> - [x] El gemelo Markdown muestra más tipos (bloques `composio`) para comparar limitaciones.
> - [ ] Nombre y catálogo de elementos documentados.
> - [ ] Decisión de formato (JSON / Markdown / dual) escrita y aplicada.
> - [ ] El usuario puede insertar al menos header, section y workflow sin editar a mano (o camino documentado).
> - [ ] Tests y prueba en Obsidian con la build instalada.
> - [ ] No introduce JS/TS en el documento.

## Plan / Tareas

> [!abstract] Pasos
>
> - [x] Renombrar gemelo MD a `.workpage` y soporte dual en la vista.
> - [x] Enriquecer gemelo MD con bloques `composio` de tools.
> - [ ] Comparar en Obsidian (build instalada) y anotar pros/contras.
> - [ ] Elegir nombre de piezas y formato(s).
> - [ ] Diseñar inserción (comandos / UI).
> - [ ] Coordinar prioridad con el resto del backlog.

## Verificación

> [!success] Antes de cerrar
> - [ ] Tests pasan
> - [ ] Build OK
> - [ ] Probado en Obsidian
> - [ ] Docs / changelog
> - [ ] Revisión de seguridad

## Documentación / Enlaces

> [!note] Enlaces
> [[Work page - página de herramienta con workflows]] · [[Work page V1 - bloques de presentación]] · [[Partir los monolitos base.ts y panel.ts e internacionalizar]]
>
> Gemelos: `Herramienta.v1-json.workpage`, `Herramienta.v1-md.workpage`

## Implementación

> [!example]- En curso
>
> ### Resumen de lo implementado
> Detección JSON/Markdown, gemelo MD como `.workpage`, bloques composio en el gemelo MD, badge de formato en la vista.
>
> ### Pendiente / seguimiento
> Comparación en Obsidian tras 0.5.18; decisión de formato; inserción de elementos.
>
> ### Fecha de cierre y versión
