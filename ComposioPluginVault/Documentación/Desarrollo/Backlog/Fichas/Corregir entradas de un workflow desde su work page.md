---
estado: Hecho
prioridad: Media
area: Workflows
categoria: UX/UI
tipo: Mejora
esfuerzo: M
orden: 620
creado: 2026-12-09
cerrado: 2026-12-09
depende_de:
  - "[[Parametrizar workflows desde las notas]]"
  - "[[Eventos custom y comando de disparo]]"
propuesta: P92
origen: Revisión visual en Obsidian 0.6.11
cssclasses:
  - backlog
---

# Corregir entradas de un workflow desde su work page

## Contexto / Problema

> [!info] Situación actual
> En una work page con un mínimo numérico de 5, ejecutar una tarjeta configurada con `with: { minimo: 1 }` muestra el error. La tarjeta conserva únicamente «Ejecutar workflow»: no hay un control que permita corregir el valor y volver a probar. El comando de eventos custom ya usa un formulario generado a partir de `inputs`.

## Por qué importa

> [!warning] Impacto
> Para corregir un filtro o ensayar otro valor desde una work page hay que editar su documento, incluso cuando los datos de ejecución pueden ser temporales.

## Propuesta

> [!tip] Qué haremos
> Ofrecer un control de parámetros para la ejecución manual de tarjetas cuyo evento declara `inputs`. Reutilizar la lógica de entradas del comando de eventos y prellenar con `with` y los valores predeterminados.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Se puede corregir el mínimo inválido desde la tarjeta y ejecutar sin editar el archivo. El campo explica el rango válido.
> - [x] Se respetan texto, número, booleano, opciones y valores predeterminados. Un workflow sin entradas conserva el botón directo.
> - [x] Una elección manual solo modifica esa ejecución. La apertura automática conserva sus parámetros y las reglas de publicación de Bases.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Extraer el editor de parámetros reutilizable y conectarlo a las tarjetas de work page.
> - [x] Probar entradas válidas, ausentes y fuera de rango y comprobar que el archivo queda intacto.

## Verificación

> [!success] Antes de cerrar
> - [x] Modal con entradas de texto, número, booleano y opciones, valores predeterminados y rango; la ejecución manual no alteró el archivo ni los parámetros automáticos.

## Documentación / Enlaces

> [!note] Enlaces
> - `src/modules/workspaces/workflows/ui/custom-event.ts`, `ui/card/card.ts` y `engine/inputs.ts`.

## Implementación

> [!example]- Implementación en 0.6.12
> Las work pages y los eventos custom comparten el formulario de parámetros. Los errores se anuncian junto al campo. La ejecución manual muestra su resultado sin editar el archivo ni cambiar las entradas del disparo automático. El modal mostró texto, número con rango 1–10, booleano y opciones, todos con etiqueta y valores predeterminados. En la work page de cobertura, ejecutar con limite 5 dio 5 resultados y al reabrir el formulario volvió a 50; el archivo no cambió. Los workflows sin entradas conservaron el botón directo. 668 pruebas, build y lint en verde.
