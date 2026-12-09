---
estado: Por hacer
prioridad: Media
area: Workflows
tipo: Mejora
esfuerzo: M
orden: 425
creado: 2026-12-09
depende_de:
  - "[[Integraciones opcionales con plugins de Obsidian]]"
  - "[[Evaluar Dataview y Templater frente a hacerlo nosotros]]"
propuesta: P53
origen: Piloto de Dataview tras la evaluación P55; Templater se aparca
cssclasses:
  - backlog
---

# Adaptador de Dataview (piloto)

## Contexto / Problema

> [!info] Situación actual
> P52 dejó detección, consentimiento y acceso a Complementos; P54, instalación asistida experimental. Falta el primer uso real.
>
> La evaluación [[Documentación/Desarrollo/Backlog/Fichas/Evaluar Dataview y Templater frente a hacerlo nosotros|P55]] concluyó: **Dataview compensa**, porque reproduce DQL, índice, expresiones y enlaces es mucho más caro; **Templater se aparca**, porque clonar su lenguaje y ejecución de JavaScript no es viable y una plantilla nativa simple cubre lo básico.

## Por qué importa

> [!warning] Impacto
> - Hoy no se pueden usar notas de la bóveda como entrada de un workflow.
> - Sin un piloto real no sabremos si Dataview se usa o solo añade dependencia.
> - El consentimiento de P52 no sirve todavía para nada visible.

## Propuesta

> [!tip] Qué haremos
> - Adaptador `src/integrations/dataview.ts` sobre `app.plugins.plugins.dataview.api`.
> - Nodo de workflow `dataview` con `query` (LIST/TABLE), `limit` y salida de filas normalizadas.
> - Solo si el usuario dio opt-in y Dataview está habilitado.
> - Si falta, la consulta es inválida o no hay permiso: error claro en ese nodo, no en toda la ejecución.
> - Tests con un `dv` simulado; sin instalar nada real.
>
> Templater queda aparcado. Si aparece una necesidad de plantillas, se plantea una plantilla nativa simple antes que un adaptador.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] `dataview.ts` tiene test hermano con `dv` simulado.
> - [ ] Un nodo sin Dataview/opt-in muestra un error local.
> - [ ] Una consulta LIST/TABLE devuelve filas normalizadas y respeta `limit`.
> - [ ] El nodo se documenta en `docs/workflows.md`.
> - [ ] `bun test`, `bun run build` y `bun run lint` pasan.
> - [ ] Se decide mantener o retirar el piloto tras medir su uso.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Definir la forma de filas (`dv.query` y `dv.pages`).
> - [ ] Implementar y probar el adaptador.
> - [ ] Añadir el nodo `dataview` al parser y a la librería.
> - [ ] Documentar el nodo y el requisito de opt-in.
> - [ ] Verificar y decidir continuidad.

## Verificación

> [!success] Antes de cerrar
> - [ ] Sin Dataview no hay errores globales.
> - [ ] Con opt-in y Dataview habilitado, la consulta funciona.
> - [ ] Build y lint en verde.
> - [ ] Release publicada.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Backlog/Fichas/Evaluar Dataview y Templater frente a hacerlo nosotros|P55]].
> - [[Documentación/Desarrollo/Backlog/Fichas/Integraciones opcionales con plugins de Obsidian|P52]].
> - [[Documentación/Desarrollo/Backlog/Fichas/Instalación asistida de plugins recomendados|P54]].

## Implementación

> [!example]- Implementación
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
