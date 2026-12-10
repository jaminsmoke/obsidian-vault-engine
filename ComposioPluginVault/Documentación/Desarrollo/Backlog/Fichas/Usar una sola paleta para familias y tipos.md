---
estado: Por hacer
prioridad: Media
area: Workflows
categoria: UX/UI
tipo: Mejora
esfuerzo: S
orden: 735
creado: 2026-12-10
depende_de:
  - "[[Rediseñar las familias de nodos]]"
propuesta: P117
origen: Revisión del backlog y de los colores en 0.7.12
cssclasses:
  - backlog
---

# Usar una sola paleta para familias y tipos

## Contexto / Problema

> [!info] Situación actual
> Hay dos paletas que no coinciden:
>
> - El Canvas asigna un color por familia con índices nativos (`canvas/insert.ts:28`): evento 6 (morado), herramienta 5 (cian), lógica 3 (amarillo), resultado 4 (verde).
> - El editor integrado asigna un acento por **tipo** en `editor/wasm/native/header.cpp`: evento coral, Composio azul petróleo, Dataview índigo, Templater violeta, condición ámbar, bucle ocre, asignación ciruela, llamada azul pizarra, presentar verde y devolver turquesa.
>
> Así, un evento es morado en un `.canvas` y coral en el editor; Dataview, Templater y Composio comparten color en el Canvas y tienen tres acentos en el editor. P108 definió la paleta por tipo, pero la familia sigue mandando en una de las dos vistas.

## Por qué importa

> [!warning] Impacto
> - El color deja de ser una pista fiable al pasar de una vista a otra.
> - Una familia nueva obliga a elegir un índice de Canvas y un acento distinto, sin relación entre ellos.
> - El contraste en claro y oscuro se comprueba dos veces y puede divergir.

## Propuesta

> [!tip] Qué haremos
> Definir una sola fuente de color por familia y por tipo. La familia aporta el tono base y el tipo su acento, o al revés, pero ambos salen de la misma tabla. Traducir la tabla al índice de color del Canvas (1–6) y al acento RGB del editor. Mantener el color de estado (en curso, error, vacío) separado del color de tipo.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] Existe una tabla única de familia y tipo con su color, y ambas vistas la consumen.
> - [ ] El mismo tipo tiene el mismo acento reconocible en el Canvas y en el editor integrado.
> - [ ] Las familias se distinguen entre sí y los tipos de una misma familia comparten una pista visual.
> - [ ] El texto y los iconos mantienen contraste en claro y oscuro, al 100 % y encuadrado.
> - [ ] Los colores de estado no se confunden con los de tipo.
> - [ ] `bun test`, `bun run build` y `bun run lint` pasan.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Extraer la paleta de P108 y de `header.cpp` a una tabla compartida.
> - [ ] Mapear familia y tipo a los índices del Canvas y a los acentos del editor.
> - [ ] Sustituir `nodeFamilies[...].color` y los valores de `header.cpp` por la tabla.
> - [ ] Verificar una muestra de los diez tipos en las dos vistas y en los dos temas.

## Verificación

> [!success] Antes de cerrar
> - [ ] Misma tarjeta, mismo color en Canvas y editor.
> - [ ] Contraste comprobado en claro y oscuro.
> - [ ] Build, lint y tests en verde.

## Documentación / Enlaces

> [!note] Enlaces
> - `src/modules/workspaces/workflows/nodes/library.ts`, `canvas/insert.ts` y `editor/wasm/native/header.cpp`.
> - [[Diseñar una cabecera por tipo de nodo|P108]], [[Rediseñar las familias de nodos|P115]] y [[Agrupar la paleta de nodos por familia|P116]].

## Implementación

> [!example]- Rellenar al terminar
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
