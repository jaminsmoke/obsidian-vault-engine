---
estado: En curso
prioridad: Media
area: Panel
categoria: UX/UI
tipo: Mejora
esfuerzo: M
orden: 610
creado: 2026-12-09
depende_de:
  - "[[Vista lateral solo Conexiones]]"
propuesta: P90
origen: Revisión visual en Obsidian 0.6.11
cssclasses:
  - backlog
---

# Encontrar herramientas dentro de una conexión

## Contexto / Problema

> [!info] Situación actual
> En el panel lateral de 346 px, GitHub mostraba 1.332 herramientas. Al expandirlo, el panel pasó a unos 57.600 px de desplazamiento vertical. «Buscar app» filtra apps y la conexión expandida carece de buscador de herramientas. La fila plegable oculta el marcador de `summary`; incluso antes de expandirla, se contaron 1.769 filas de herramientas montadas en secciones cerradas.

## Por qué importa

> [!warning] Impacto
> Es fácil pasar por alto que se puede ampliar una app. Una vez abierta una conexión grande, localizar una acción o pasar a la siguiente app exige recorrer una lista muy larga.

## Propuesta

> [!tip] Qué haremos
> Hacer visible el control de expandir y ofrecer búsqueda por nombre y slug dentro de una app. Cargar el listado cuando se abra y limitar la cantidad visible, manteniendo las tareas de conexión separadas del control de expansión.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] Se distingue si una app está expandida y se puede plegar con clic y teclado. Los botones de cuenta mantienen sus acciones.
> - [ ] En una app de 1.000 o más tools se encuentra una herramienta por nombre o slug sin recorrer el listado completo.
> - [ ] Los paneles cerrados no montan todas las filas; los filtros de apps y el indicador de herramientas documentadas se mantienen.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Separar la búsqueda de apps de la búsqueda interna de herramientas y comprobar el comportamiento con GitHub.
> - [ ] Medir filas montadas antes y después de abrir la conexión.

## Verificación

> [!success] Antes de cerrar
> - [ ] Repetir el caso en Obsidian y conservar una captura o medida comparable.

## Documentación / Enlaces

> [!note] Enlaces
> - `src/ui/view/connections.ts`, en `renderToolkit` y `renderToolkitToolList`, y `src/ui/styles/view.css`.

## Implementación

> [!example]- Implementación
> Cada app tiene un control de expansión independiente de las cuentas. El listado se monta al abrir, permite buscar por nombre o slug y presenta 40 resultados por tanda.
