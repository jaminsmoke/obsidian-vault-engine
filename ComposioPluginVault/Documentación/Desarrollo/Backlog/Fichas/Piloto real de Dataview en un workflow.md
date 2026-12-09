---
estado: Por hacer
prioridad: Media
area: Workflows
tipo: Investigación
esfuerzo: S
orden: 465
creado: 2026-12-09
depende_de:
  - "[[Consolidar la integración con Dataview]]"
  - "[[Soporte TASK en el nodo Dataview]]"
propuesta: P61
origen: P56; la integración está completa pero todavía no se usa en un workflow real
cssclasses:
  - backlog
---

# Piloto real de Dataview en un workflow

## Contexto / Problema

> [!info] Situación actual
> P53–P60 dejaron el adaptador, el nodo, parámetros, origen, inspector y `TASK`. Todo está probado con tests y con workflows temporales, pero **ningún workflow del producto usa Dataview**.
>
> Sin un caso real no podemos saber si el puente aporta valor, si sobra o si tiene fricción de uso. P56 ya concluyó que no hay código core que retirar; lo que falta es demostrar que la integración se usa.

## Por qué importa

> [!warning] Impacto
> - Una integración sin uso real es deuda: mantenimiento, ajustes y soporte sin retorno.
> - Los tests sintéticos no detectan fricción de autoría: consultas largas, resultados poco útiles o páginas que no encajan.
> - El piloto decide si se mantiene, se ajusta o se retira con datos, no con intuición.

## Propuesta

> [!tip] Qué haremos
> Crear un paquete real en `Workspaces/Dataview/` con un caso útil, read-only y sin efectos externos:
>
> - **Caso:** cobertura del catálogo por toolkit. Responde «cuántas fichas hay por toolkit» sobre las 1.769 fichas de `Documentación/Desarrollo/Conexiones`, algo que hoy exige contarlas a mano.
> - **Workflow:** inicio con `limite` (número, 50 por defecto) → nodo `dataview` → `return cobertura`.
> - **Consulta:**
>
> ```yaml
> type: dataview
> id: cobertura
> query: |-
>   TABLE length(rows) AS Total
>   FROM "Documentación/Desarrollo/Conexiones"
>   WHERE toolkit
>   GROUP BY toolkit
>   SORT length(rows) DESC
>   LIMIT {{input.limite}}
> ```
>
> - **Work page:** `Cobertura de herramientas.workpage` con `output: cobertura` y `with: { limite: 50 }`.
> - **Por qué este caso:** usa `GROUP BY` y agregación, justo lo que sería caro reproducir a mano; es datos reales del proyecto; no escribe nada ni llama a tools.
>
> El piloto no busca sustituir la Base del backlog ni renderizar por renderizar: busca validar el puente y medir fricción. Si el caso solo necesitara una tabla estática, no contaría.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] Existe `Workspaces/Dataview/Cobertura de herramientas/` con `workspace.json`, `Flujo.workflow` y work page.
> - [ ] El workflow arranca, consulta y devuelve `cobertura`.
> - [ ] La work page ejecuta el workflow y muestra la tabla.
> - [ ] Una ejecución real queda documentada con filas, tiempo y fricción.
> - [ ] La decisión **mantener / ajustar / retirar** queda escrita.
> - [ ] Cualquier cambio de código necesario se separa en su propia ficha.
> - [ ] `bun test`, `bun run build` y `bun run lint` siguen en verde.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Crear el manifiesto del workspace con id `dataview.cobertura-herramientas`.
> - [ ] Crear el workflow con el nodo `dataview` y `return cobertura`.
> - [ ] Crear la work page con `with` y `output`.
> - [ ] Ejecutar desde la work page y revisar filas/orden.
> - [ ] Medir tiempo de autoría, errores y utilidad percibida.
> - [ ] Decidir y cerrar.

## Verificación

> [!success] Antes de cerrar
> - [ ] Dataview habilitado y con opt-in.
> - [ ] La consulta devuelve filas y respeta `limite`.
> - [ ] La work page muestra el resultado sin errores.
> - [ ] No hay regresiones de `TABLE`, `LIST` o `TASK`.
> - [ ] Decisión registrada; si es retirar, se abre la ficha de retirada.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Backlog/Fichas/Consolidar la integración con Dataview|P56]] — plan padre.
> - [[Documentación/Desarrollo/Backlog/Fichas/Adaptadores de Dataview y Templater|P53]] — adaptador y nodo.
> - [[Documentación/Desarrollo/Backlog/Fichas/Parámetros en consultas de Dataview|P57]] — `{{input.*}}`.
> - [[Documentación/Desarrollo/Backlog/Fichas/Origen configurable para Dataview|P58]] — `origin`.
> - [[Documentación/Desarrollo/Backlog/Fichas/Editar consultas de Dataview desde el inspector|P59]] — inspector.
> - [[Documentación/Desarrollo/Backlog/Fichas/Soporte TASK en el nodo Dataview|P60]] — `TASK`.
> - [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]].

## Implementación

> [!example]- Rellenar al terminar
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
