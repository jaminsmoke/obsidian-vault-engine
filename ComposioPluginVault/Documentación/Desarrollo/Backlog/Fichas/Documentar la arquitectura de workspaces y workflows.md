---
estado: En curso
prioridad: Alta
area: Documentación
categoria: Arquitectura
tipo: Mejora
esfuerzo: M
orden: 735
creado: 2026-12-10
depende_de:
  - "[[Rediseñar las familias de nodos]]"
propuesta: P119
origen: Revisión de P115 y de la carpeta Arquitectura, 2026-12-10
cssclasses:
  - backlog
---

# Documentar la arquitectura de workspaces y workflows

> [!note] Estado 2026-12-10
> En curso junto con [[Aplicar la meta Unreal del nodo base en el grafo|P120]]. Primera versión en `Arquitectura/Workspaces/` (workflows, familias, workpages). Meta de [[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Nodo base|Nodo base]] cerrada en docs (cabecera + cuerpo = pines). Al aplicar P120 y comprobarlo, ambas fichas pasan a Hecho en el mismo release. Capturas reales de la muestra de diez tipos pueden quedar como seguimiento si no bloquean el cierre.

## Contexto / Problema

> [!info] Situación actual
> [[Documentación/Desarrollo/Arquitectura/Arquitectura|Arquitectura]] explica las capas de `src/` y la política de tests. No explica cómo se organiza un workspace ni cómo se lee y se ejecuta un workflow. Esa información vive dispersa en `docs/workflows.md`, en las fichas del backlog y en el código.
>
> P115 cambió la presentación de los nodos: cinco familias, una familia Llamada con cuatro destinos y una cabecera con familia y destino. La guía pública ya lo cuenta, pero la carpeta de arquitectura no tiene una referencia interna que fije las decisiones y las relacione con el código.

## Por qué importa

> [!warning] Impacto
> - Sin una referencia interna, cada cambio de workspaces o workflows obliga a reconstruir el modelo leyendo varias carpetas.
> - Las fichas explican decisiones pasadas; no son un mapa del estado actual.
> - La guía pública está pensada para el usuario. Falta la vista de arquitectura: fronteras, formato, ciclo de vida y reglas que no se ven en la interfaz.
> - Las imágenes de familias, cabeceras, iconos y colores hacen revisable el diseño sin abrir el código.

## Propuesta

> [!tip] Qué haremos
> Crear una subcarpeta viva dentro de `Arquitectura/` para workspaces. Los workflows y las work pages son partes del workspace y viven en subcarpetas propias. Cada nota describe el estado actual y la intención, no un historial. Las fichas siguen contando el porqué y el cuándo.
>
> ```text
> Arquitectura/
>   Workspaces/
>     Workspaces.md               # paquete, manifiesto, ciclo de vida y mapa
>     Workflows/
>       Workflows.md              # formato, editor y ejecución
>       Familias de nodos.md      # familias, destinos, cabeceras y colores
>       Imagenes/                 # esquemas de cada familia
>     Workpages/
>       Workpages.md              # formato, secciones, banner y ejecución
> ```
>
> Reglas:
> - La guía pública `docs/workflows.md` sigue siendo la referencia para el usuario.
> - La nota interna explica la arquitectura y enlaza a la guía; no la copia entera.
> - Si cambia el código o una decisión, se actualiza la nota en el mismo cambio.
> - Las imágenes muestran la cabecera, el icono y el color de cada familia. Primero esquemas; después capturas reales de la muestra de los diez tipos.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Existe `Arquitectura/Workspaces/` con un mapa enlazado desde [[Documentación/Desarrollo/Arquitectura/Arquitectura|Arquitectura]].
> - [x] `Workspaces.md` cubre raíz, family, manifiesto, ciclo de vida, ejemplo y reglas.
> - [x] `Workflows/Workflows.md` cubre el formato `.workflow`, el editor, la ejecución y los nodos.
> - [x] `Workflows/Familias de nodos.md` cubre las cinco familias, los diez tipos, los cuatro destinos de Llamada, colores, iconos y cabeceras.
> - [x] `Workpages/Workpages.md` cubre formatos, campos, ejecución y relación con el workspace.
> - [x] Hay una imagen por familia en `Workflows/Imagenes/`.
> - [ ] Las imágenes son capturas reales de una muestra de los diez tipos.
> - [ ] El usuario revisa el conjunto y confirma que refleja cómo queremos workspaces y workflows.
> - [ ] Los enlaces internos y las imágenes se ven en Obsidian.
> - [ ] No hay contradicciones con `docs/workflows.md` ni con el código.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Crear `Arquitectura/Workspaces/` y el mapa en `Workspaces.md`.
> - [x] Documentar workspaces y su manifiesto.
> - [x] Documentar workflows, editor y ejecución.
> - [x] Documentar familias, destinos, cabeceras y colores.
> - [x] Documentar work pages, sus formatos y su ejecución.
> - [x] Crear los esquemas de las cinco familias.
> - [x] Enlazar la subcarpeta desde Arquitectura.
> - [ ] Revisar con el usuario y ajustar el nivel de detalle.
> - [ ] Crear la muestra de los diez tipos y sustituir los esquemas por capturas.
> - [ ] Repasar enlaces, imágenes y ejemplos.

## Verificación

> [!success] Antes de cerrar
> - [ ] Las notas se leen en Obsidian sin enlaces rotos.
> - [ ] Las cinco imágenes se ven en claro y oscuro.
> - [ ] El ejemplo de `Workspaces/GitHub/Repositories List/` coincide con el manifiesto y el workflow reales.
> - [ ] Las cabeceras descritas coinciden con la tarjeta HTML y con el editor integrado.
> - [ ] `docs/workflows.md` y la nota interna no se contradicen.
> - [ ] Revisión del usuario.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Arquitectura/Arquitectura|Arquitectura]].
> - [[Documentación/Desarrollo/Arquitectura/Workspaces/Workspaces|Workspaces]].
> - [[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Workflows|Workflows]].
> - [[Familias de nodos|Familias de nodos]].
> - [[Documentación/Desarrollo/Arquitectura/Workspaces/Workpages/Workpages|Workpages]].
> - [[Documentación/Desarrollo/Backlog/Fichas/Rediseñar las familias de nodos|P115]].
> - [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]] y [`docs/workflows.md`](https://github.com/jaminsmoke/obsidian-composio-tools/blob/main/docs/workflows.md).
> - `src/modules/workspaces/packages/manifest/format.ts`, `src/modules/workspaces/workflows/document/format.ts` y `src/modules/workspaces/workflows/nodes/library.ts`.

## Implementación

> [!example]- Implementación parcial 2026-12-10
> **Estructura.** `Workspaces.md`; `Workflows/` con `Workflows.md`, `Familias de nodos.md` y cinco SVG en `Imagenes/`; `Workpages/` con `Workpages.md`.
>
> **Contenido.** Workspaces: raíz `Workspaces/`, family opcional, `workspace.json`, ciclo de vida, ejemplo `Repositories List` y mapa. Workflows: formato Canvas, tarjeta YAML, editor, ejecución y puertos. Familias: tabla de los diez tipos, colores 6/5/3/2/4, iconos y cabeceras «Familia · Destino» para Llamada. Workpages: JSON y Markdown, campos, banner, secciones, ejecución y relación con el manifiesto.
>
> **Pendiente.** Revisión del usuario, muestra de los diez tipos y capturas reales. Los SVG actuales son esquemas con los colores, iconos y textos reales; no son capturas de Obsidian.
