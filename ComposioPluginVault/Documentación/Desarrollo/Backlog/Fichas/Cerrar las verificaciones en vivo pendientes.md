---
estado: Hecho
prioridad: Baja
area: Desarrollo
tipo: Deuda técnica
esfuerzo: S
orden: 640
creado: 2026-12-09
cerrado: 2026-12-09
depende_de:
  - "[[Inspeccionar nodos y ejecuciones]]"
  - "[[Asistente de primera vez y tarjeta de seguridad]]"
  - "[[Ajustes con colores del tema y secciones colapsables]]"
propuesta: P96
origen: Pendientes anotados en 0.5.8, 0.5.30 y 0.5.31
cssclasses:
  - backlog
---

# Cerrar las verificaciones en vivo pendientes

## Contexto / Problema

> [!info] Situación actual
> Tres comprobaciones quedaron cubiertas por tests pero nadie las vio en Obsidian:
>
> - El inspector rechaza un valor inválido del `if` (0.5.8): el aviso y el no guardar están probados, pero no se vio en pantalla.
> - El asistente de primera vez y la tarjeta de seguridad tras instalar (0.5.31): falta el recorrido completo con una bóveda sin clave.
> - Los colores de estado en tema claro y de comunidad (0.5.30): solo se miró el tema oscuro.

## Por qué importa

> [!warning] Impacto
> Un test no dice si un aviso se lee, si un botón se ve o si un color contrasta. Son pantallas de primera impresión, y el fallo se descubre cuando lo ve un usuario.

## Propuesta

> [!tip] Qué haremos
> Pasar las tres en la bóveda de desarrollo y anotar el resultado en la ficha de cada una. Si algo falla, abrir ficha de bug con la captura. Sin cambios de código salvo que una prueba falle.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] El inspector muestra el error de un valor inválido y no guarda la tarjeta.
> - [x] El asistente se recorre de principio a fin sin clave, y la tarjeta de seguridad muestra sus cinco filas.
> - [x] Los colores de estado se ven en tema claro y en uno de comunidad.
> - [x] Las tres fichas originales tienen la nota de verificación.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Valor inválido en el inspector del `if`, con el Canvas cerrado.
> - [x] Asistente de primera vez en una copia de la bóveda sin clave.
> - [x] Captura en tema claro y en un tema de comunidad.
> - [x] Anotar el resultado y cerrar.

## Verificación

> [!success] Antes de cerrar
> - [x] Tres capturas guardadas
> - [x] Notas añadidas a las fichas P84, P8 y P12

> [!success] Comprobación en Obsidian
> El `if` con `older-than-days` y valor `abc` mostró el error y no guardó la tarjeta. El asistente abrió en el paso 1, avanzó al 2 y se pudo saltar sin clave. La tarjeta de seguridad mostró sus cinco filas y los colores de estado se leyeron con el tema comunitario Minimal en modo claro. Sin cambios de código.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Inspeccionar nodos y ejecuciones]], [[Asistente de primera vez y tarjeta de seguridad]], [[Ajustes con colores del tema y secciones colapsables]].
> - `src/modules/workspaces/workflows/ui/inspector/forms/condition.ts`, `ui/settings/status.ts`.

## Implementación

> [!example]- Implementación en 0.7.8
> Verificación en vivo sin cambios de código. Se comprobó el flujo de validación del `if` en el editor, se recorrió el asistente hasta el paso 2 y se comprobó el salto sin clave, y se revisaron las cinco filas de la tarjeta de seguridad con el tema comunitario Minimal en claro. Las notas quedaron en P84, P8 y P12.
