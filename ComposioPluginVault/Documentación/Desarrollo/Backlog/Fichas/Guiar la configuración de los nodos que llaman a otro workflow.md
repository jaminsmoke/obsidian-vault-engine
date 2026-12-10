---
estado: Por hacer
prioridad: Media
area: Workflows
categoria: UX/UI
tipo: Mejora
esfuerzo: M
orden: 720
creado: 2026-12-09
depende_de:
  - "[[Revisar el catálogo y el propósito de los nodos de workflow]]"
  - "[[Rediseñar las familias de nodos]]"
propuesta: P114
origen: Revisión P110 del nodo call; alcance reducido tras P115
cssclasses:
  - backlog
---

# Guiar la configuración de los nodos que llaman a otro workflow

> [!success] Decisión 2026-12-10 — alcance reducido
> El selector de destino y el cambio de destino pasan a [[Rediseñar las familias de nodos|P115]]. Esta ficha conserva el **contrato del destino**: entradas declaradas por su evento, salidas nombradas por sus `return`, validación de `with` y `output` antes de guardar, y ayuda sobre las salidas que dependen de una rama. No implementa el selector ni la reescritura del destino.

## Contexto / Problema

> [!info] Situación actual
> El formulario de `call` pide `workflow` y `output` como texto libre, y `with` se edita en YAML (`ui/inspector/forms/call.ts`). El parser solo comprueba el formato. Una salida con nombre válido que el destino no devuelve se descubre al ejecutar, con `wfe.outputMissing`.
>
> El registro de workflows conoce el identificador, la ruta y el evento de cada destino, pero no sus entradas ni sus salidas (`registry/entries.ts`). El controlador ya puede leer las entradas de un evento (`eventInputs(path, eventId)`), y las salidas se pueden leer del grafo como los nodos `return`.
>
> Un destino con varios eventos es ambiguo: `locateWorkflow` falla con «elige evento» porque el nodo `call` no guarda el evento. El formulario debe explicarlo, no adivinar.

## Por qué importa

> [!warning] Impacto
> - Sin ver el contrato, el usuario escribe nombres de memoria.
> - Un `output` mal escrito falla después de gastar consultas.
> - Un `with` con claves que el destino no declara pasa el parser y falla o se ignora al ejecutar.
> - Una salida puede depender de la rama recorrida; el aviso debe explicar que su ausencia en una ejecución es posible.

## Propuesta

> [!tip] Qué haremos
> Con el destino ya elegido en P115, cargar su contrato y mostrarlo en el formulario:
>
> - **Entradas:** nombre, tipo y valor predeterminado de los `inputs` del evento del destino.
> - **Salidas:** nombres de sus nodos `return`. Si un `return` no tiene nombre, se explica que no se puede seleccionar.
> - **`output` vacío:** entrega el objeto con todas las salidas por su nombre.
> - **Salida por rama:** una salida declarada puede no existir en una ejecución concreta. Se conserva el diagnóstico del motor.
>
> Validar antes de guardar:
>
> - Una clave de `with` que no figure entre las entradas se marca con el nombre del destino.
> - Un `output` que no figure entre las salidas declaradas se marca antes de guardar.
> - Si el destino no existe, tiene varios eventos o no se puede leer, se explica el motivo y se conserva la referencia existente. La falta de destino no impide guardar una referencia histórica.
>
> Mantener la edición avanzada de `with` para literales, `{{item.campo}}` y `{{input.nombre}}`.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] Al editar un `call` con destino disponible se ven sus entradas (nombre, tipo y predeterminado) y sus salidas nombradas, sin perder los valores ni las referencias actuales.
> - [ ] Una clave de `with` no declarada y un `output` no declarado se identifican antes de guardar, con el nombre del destino y del nodo.
> - [ ] La ayuda explica que `output` vacío entrega todas las salidas por nombre y que una salida puede depender de la rama.
> - [ ] Si el destino falta, tiene varios eventos o no se puede leer, el formulario explica el motivo y conserva la referencia; no se bloquea el guardado por un destino ausente.
> - [ ] «Repositorios archivados» sigue llamando a «Repositorios sin actividad» con `dias: 60` y `repositorios`. Se prueba también omitir `output` y abrir una referencia histórica.
> - [ ] El selector de destino y el cambio de destino se prueban desde P115, no desde esta ficha.
> - [ ] `bun test`, `bun run build` y `bun run lint` pasan.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Añadir una lectura del contrato del destino: evento resuelto, `inputs` y nombres de `return`.
> - [ ] Mostrar el contrato en `ui/inspector/forms/call.ts` y conservar la edición avanzada de `with`.
> - [ ] Validar `with` y `output` antes de guardar, con mensajes que nombren nodo y destino.
> - [ ] Resolver el caso de destino ausente o con varios eventos sin perder la referencia.
> - [ ] Probar el fixture, `output` vacío y una referencia histórica.
>
> El selector llega de P115. El contrato se puede implementar y probar con un `call` existente mientras P115 está pendiente.

## Verificación

> [!success] Antes de cerrar
> - [ ] Contrato visible y validado en el fixture de repositorios.
> - [ ] Referencia histórica conservada con el destino ausente.
> - [ ] Build, lint y tests en verde.

## Documentación / Enlaces

> [!note] Enlaces
> - `src/modules/workspaces/workflows/ui/inspector/forms/call.ts`, `engine/controller.ts` (`eventInputs`), `document/graph.ts` y `registry/lookup.ts`.
> - [[Rediseñar las familias de nodos|P115]], [[Llamar a un workflow desde otro Canvas]], [[Editar los demás nodos desde el inspector]] y [[Unificar el inspector de workflows en la pestaña derecha]].

## Implementación

> [!example]- Rellenar al terminar
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
