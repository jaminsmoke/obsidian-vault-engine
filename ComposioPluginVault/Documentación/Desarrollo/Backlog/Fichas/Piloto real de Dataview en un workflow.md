---
estado: Hecho
prioridad: Media
area: Workflows
tipo: Investigación
esfuerzo: S
orden: 465
creado: 2026-12-09
cerrado: 2026-12-09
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
> - [x] Existe `Workspaces/Dataview/Cobertura de herramientas/` con `workspace.json`, `Flujo.workflow` y work page.
> - [x] El workflow arranca, consulta y devuelve `cobertura`.
> - [x] La work page ejecuta el workflow y muestra la tabla (P62).
> - [x] Una ejecución real queda documentada con filas, tiempo y fricción.
> - [x] La decisión **mantener / ajustar / retirar** queda escrita: **mantener**.
> - [x] Cualquier cambio de código necesario se separa en su propia ficha: [[Documentación/Desarrollo/Backlog/Fichas/Tabla automática para salidas de registros|P62]].
> - [x] `bun test`, `bun run build` y `bun run lint` siguen en verde.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Crear el manifiesto del workspace con id `dataview.cobertura-herramientas`.
> - [x] Crear el workflow con el nodo `dataview` y `return cobertura`.
> - [x] Crear la work page con `with` y `output`.
> - [x] Ejecutar desde la work page y revisar filas/orden.
> - [x] Medir tiempo de autoría, errores y utilidad percibida.
> - [x] Decidir y cerrar.

## Verificación

> [!success] Antes de cerrar
> - [x] Dataview habilitado y con opt-in.
> - [x] La consulta devuelve filas y respeta `limite`.
> - [x] La work page muestra el resultado sin errores.
> - [x] No hay regresiones de `TABLE`, `LIST` o `TASK`.
> - [x] Decisión registrada: mantener; la mejora de tabla queda en P62.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Backlog/Fichas/Consolidar la integración con Dataview|P56]] — plan padre.
> - [[Documentación/Desarrollo/Backlog/Fichas/Adaptadores de Dataview y Templater|P53]] — adaptador y nodo.
> - [[Documentación/Desarrollo/Backlog/Fichas/Parámetros en consultas de Dataview|P57]] — `{{input.*}}`.
> - [[Documentación/Desarrollo/Backlog/Fichas/Origen configurable para Dataview|P58]] — `origin`.
> - [[Documentación/Desarrollo/Backlog/Fichas/Editar consultas de Dataview desde el inspector|P59]] — inspector.
> - [[Documentación/Desarrollo/Backlog/Fichas/Soporte TASK en el nodo Dataview|P60]] — `TASK`.
> - [[Documentación/Desarrollo/Backlog/Fichas/Tabla automática para salidas de registros|P62]] — fricción detectada: tabla en work page.
> - [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]].

## Implementación

> [!example]- Cierre 2026-12-09
> **Paquete creado.** `Workspaces/Dataview/Cobertura de herramientas/` con `workspace.json`, `Flujo.workflow` y `Cobertura de herramientas.workpage`.
>
> **Workflow.** Inicio con `limite` (50 por defecto, máximo 200) → nodo `dataview` con la consulta `GROUP BY toolkit` → `return cobertura`. La work page pasa `with: { limite: 50 }`.
>
> **Ejecución real.**
> - Workflow reconocido como `dataview.cobertura-herramientas`.
> - Los tres nodos `done`; 9 filas; consulta Dataview en 26 ms.
> - Filas: googledrive 105, gmail 63, notion 62, googlesheets 58, googlecalendar 50, googledocs 48, googlemeet 25, googletasks 18, googleslides 8.
> - La work page muestra las filas como lista al cerrar el piloto; [[Documentación/Desarrollo/Backlog/Fichas/Tabla automática para salidas de registros|P62]] las convirtió en tabla automática.
>
> **Decisión:** **mantener**. El puente funciona y el caso es real. La única fricción era el render tabular en work pages, ya resuelta en [[Documentación/Desarrollo/Backlog/Fichas/Tabla automática para salidas de registros|P62]].
>
> **Verificación global.** 630 pass, 0 fail, 2 174 expectativas, 75 archivos. Sin cambios de código; build y lint en verde.
