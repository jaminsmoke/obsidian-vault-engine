---
estado: Por hacer
prioridad: Baja
area: Desarrollo
tipo: Deuda técnica
esfuerzo: S
orden: 640
creado: 2026-12-09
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
> - [ ] El inspector muestra el error de un valor inválido y no guarda la tarjeta.
> - [ ] El asistente se recorre de principio a fin sin clave, y la tarjeta de seguridad muestra sus cinco filas.
> - [ ] Los colores de estado se ven en tema claro y en uno de comunidad.
> - [ ] Las tres fichas originales tienen la nota de verificación.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Valor inválido en el inspector del `if`, con el Canvas cerrado.
> - [ ] Asistente de primera vez en una copia de la bóveda sin clave.
> - [ ] Captura en tema claro y en un tema de comunidad.
> - [ ] Anotar el resultado y cerrar.

## Verificación

> [!success] Antes de cerrar
> - [ ] Tres capturas guardadas
> - [ ] Notas añadidas a las fichas P84, P8 y P12

## Documentación / Enlaces

> [!note] Enlaces
> - [[Inspeccionar nodos y ejecuciones]], [[Asistente de primera vez y tarjeta de seguridad]], [[Ajustes con colores del tema y secciones colapsables]].
> - `src/modules/workspaces/workflows/ui/inspector/forms/condition.ts`, `ui/settings/status.ts`.

## Implementación

> [!example]- Rellenar al terminar
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
