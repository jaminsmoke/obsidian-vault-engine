---
estado: Hecho
prioridad: Media
area: Workflows
categoria: UX/UI
tipo: Mejora
esfuerzo: S
orden: 615
creado: 2026-12-09
cerrado: 2026-12-09
depende_de: []
propuesta: P91
origen: Revisión visual en Obsidian 0.6.11
cssclasses:
  - backlog
---

# Dar prioridad al contenido y al estado en las work pages

## Contexto / Problema

> [!info] Situación actual
> La work page «Cobertura de herramientas» antepone «Formato · JSON» y «WORK PAGE» al título, y repite «Workflows» y el ID del workflow antes de la acción. Antes de ejecutar, «Solo lectura» aparece en el mismo sitio que luego muestra «Ejecución completada». En el caso vacío se apilan el aviso de éxito y una segunda explicación de que se completó correctamente.

## Por qué importa

> [!warning] Impacto
> Los detalles del formato compiten con la tarea principal. El texto «Solo lectura» informa sobre un permiso y deja sin expresar si hay resultados, si el flujo aún no se ha ejecutado o si espera un disparo automático.

## Propuesta

> [!tip] Qué haremos
> Dar precedencia al título, la acción y su resultado. Reservar la información técnica para el contexto de edición o inspección y usar estados claros y breves para espera, ejecución, resultado vacío y error.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Una work page de uso diario presenta primero su título y el flujo que puede ejecutar. El formato y el ID siguen siendo consultables al editar o inspeccionar.
> - [x] Se distinguen los estados inicial, ejecutando, completado, vacío y error mediante texto. Los avisos de vacío no presentan el resultado como error.
> - [x] La comprobación cubre una Work page JSON, una Markdown y una página con varios workflows.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Recorrer los estados con un workflow simple y uno sin coincidencias y revisar títulos y textos visibles.

## Verificación

> [!success] Antes de cerrar
> - [x] Work page JSON y Markdown, una con dos workflows: títulos y estados antes de los detalles, estados inicial/completado/vacío/error y sin avisos de vacío como error.

## Documentación / Enlaces

> [!note] Enlaces
> - `src/modules/workspaces/workpages/view.ts`, `workflows/ui/card/card.ts` y `workflows/ui/card/output.ts`.

## Implementación

> [!example]- Implementación en 0.6.12
> El título y las tarjetas aparecen antes de los detalles técnicos. Las tarjetas distinguen espera, ejecución, resultado, vacío y error, y dejan visible la acción de reintentar. Comprobado en Obsidian: work page JSON con título, acción y estado antes de Detalles de la página, sin badge de formato ni kicker. Estados vistos: inicial, completado, vacío sin error y error con botón Reintentar. Una work page Markdown con dos workflows mostró el título primero y un único bloque de detalles con el workflow listado una vez. 668 pruebas, build y lint en verde.
