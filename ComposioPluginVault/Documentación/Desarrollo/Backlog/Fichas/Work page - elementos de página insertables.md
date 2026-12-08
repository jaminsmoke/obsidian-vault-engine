---
estado: Por hacer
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

## Contexto / Problema

> [!info] Situación actual
> La work page V1 ya entiende **header**, **section** y **workflow** en JSON, y hay un gemelo Markdown. Aún no hay un modelo claro de «piezas» que el usuario pueda **insertar** en la página (como un header, una sección, un hueco de workflow…), ni nombre estable para esas piezas (no confundir con bloques `composio` de tools, ni con «layers»).
>
> Markdown y JSON se ven parecidos hoy; Markdown hereda más render nativo de Obsidian, JSON tipa mejor el protocolo del plugin. **No está decidido** quedarnos con uno, con los dos, o un híbrido.

## Por qué importa

> [!warning] Impacto
> Sin piezas insertables y sin decisión de formato, cada mejora de presentación será ad hoc. Conviene un ítem propio, **después** de prioridades más urgentes (p. ej. [[Partir los monolitos base.ts y panel.ts e internacionalizar]]), para no mezclar refactors grandes con diseño de UI de work page.

## Propuesta

> [!tip] Qué haremos
> - Acordar **nombre** de las piezas de página (candidato provisional: *elementos* / *piezas*; evitar «bloques» y «layers» si confunden).
> - Definir catálogo insertable (empezando por lo de V1: header, section, workflow) y cómo el usuario los añade (comando, menú, plantilla parcial — no una plantilla rígida de página entera).
> - Resolver formato: ¿Markdown, JSON, o ambos compatibles?
> - Seguir la regla: **datos en el vault, render en el plugin** (sin TS/JS ejecutable en el archivo).
> - Mejoras de render de `.workflow`: **otro ítem**, no este.

## Ideas abiertas

> [!question] Por decidir
> - Nombre definitivo de las piezas de página.
> - ¿Un formato o dos?
> - ¿Inserción desde la UI de la work page, desde la paleta de comandos, o ambas?
> - Prioridad relativa frente a monolitos, OAuth, asistente de primera vez, etc.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] Nombre y catálogo de elementos documentados.
> - [ ] Decisión de formato (JSON / Markdown / dual) escrita y aplicada.
> - [ ] El usuario puede insertar al menos header, section y workflow sin editar JSON a mano (o el camino elegido está documentado).
> - [ ] Tests y prueba en Obsidian con la build instalada.
> - [ ] No introduce JS/TS en el documento de la work page.

## Plan / Tareas

> [!abstract] Pasos
>
> - [ ] Comparar gemelos V1 en Obsidian y anotar pros/contras.
> - [ ] Elegir nombre de las piezas y formato(s).
> - [ ] Diseñar inserción (comandos / UI).
> - [ ] Implementar y documentar.
> - [ ] Coordinar prioridad con el resto del backlog (monolitos, etc.).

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
> Gemelos actuales: `Herramienta.v1-json.workpage`, `Herramienta.v1-md.md`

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
