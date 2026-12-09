---
estado: Hecho
prioridad: Alta
area: Workflows
categoria: UX/UI
tipo: Bug
esfuerzo: M
orden: 595
creado: 2026-12-09
cerrado: 2026-12-09
depende_de: []
propuesta: P87
origen: Revisión visual en Obsidian 0.6.11
cssclasses:
  - backlog
---

# Hacer navegables las tablas de workflows con datos largos

## Contexto / Problema

> [!info] Situación actual
> En una ventana emulada de 1280 × 800, una work page de 557 px mostraba una tabla de cinco columnas. Diez filas simuladas con una URL e identificadores largos ocuparon 1.984 px de alto. Una fila medía 196 px y la columna Estado 56 px, de modo que «Completado» se partía. El paginador estaba fuera de la vista. Al activar «Siguiente» con el foco en el botón, la página avanzó y el foco pasó a `BODY`.

## Por qué importa

> [!warning] Impacto
> Cuesta comparar registros y alcanzar los controles de navegación. La persona que usa teclado pierde su posición al cambiar de página.

## Propuesta

> [!tip] Qué haremos
> Dar a las columnas un ancho mínimo razonable en vistas estrechas y ofrecer acceso al valor completo de las celdas largas. Mantener el recuento y la navegación cerca de las filas y conservar el foco al paginar.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Con 28 registros de cinco columnas y una referencia larga, la tabla sigue siendo legible en un panel de unos 550 px. El valor íntegro se puede consultar.
> - [x] El recuento y el paginador se pueden alcanzar y utilizar con teclado. Al cambiar de página el foco queda en un control equivalente, también en la última página.
> - [x] Se comprueba el mismo comportamiento en una work page y en un `print` con tabla.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Revisar el ancho de columnas y el contenedor de resultados por separado de la navegación.
> - [x] Repetir el caso de tres páginas en ancho normal y compacto.

## Verificación

> [!success] Antes de cerrar
> - [x] Work page de 550 px con 28 filas y rutas de hasta 212 caracteres: tres páginas, scroll propio, encabezado sticky y foco conservado al paginar. Veinte valores largos plegados con el texto íntegro disponible.

## Documentación / Enlaces

> [!note] Enlaces
> - `src/modules/workspaces/workflows/ui/card/output.ts`, `ui/styles.css` y `src/core/data/format/table.ts`.

## Implementación

> [!example]- Implementación en 0.6.12
> La tabla conserva el contenido íntegro con desplazamiento propio, encabezados fijos y columnas que dejan espacio a los datos. El paginador actualiza únicamente el resultado y conserva el foco. Verificado en una work page de 550 px con 28 filas, cinco columnas y rutas de hasta 212 caracteres: tres páginas de diez, contenedor de 538×372 px con desplazamiento propio, encabezado sticky y filas de 40 px. Los 20 valores de más de 100 caracteres se pliegan a 72 caracteres y el texto íntegro queda en un details. Al paginar, el foco pasa a Anterior en la última página. 668 pruebas, build y lint en verde.
