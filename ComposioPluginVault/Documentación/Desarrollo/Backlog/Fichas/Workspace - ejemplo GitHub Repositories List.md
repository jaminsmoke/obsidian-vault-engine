---
estado: Por hacer
prioridad: Media
area: Workflows
tipo: Mejora
esfuerzo: M
orden: 290
creado: 2026-12-08
depende_de:
  - "[[Workspace - crear work page desde el árbol]]"
  - "[[Work page - página de herramienta con workflows]]"
propuesta: P26
origen: Demo real post-0.5.25
cssclasses:
  - backlog
---

# Workspace: ejemplo GitHub Repositories List

> [!note] Arranque 2026-12-08
> El vault solo tiene `Workspaces/Ejemplo/` (flujo casi vacío) y la family vacía `GitHub/`. Hace falta un **paquete de ejemplo real**: listar repositorios y mostrarlos en una work page. A la vez, cerrar el contrato de **qué salida** consume la página (no el nodo `print` del Canvas).

## Contexto / Problema

> [!info] Situación actual
> - `Ejemplo` sirve como mínimo de manifiesto + workflow, pero no enseña tools, outs ni work page.
> - En fixtures ya hubo `repositorios-sin-actividad` + work page con `output: repositorios`; en el vault de demo eso se retiró.
> - El nodo `print` (“Mostrar resultado”) es útil en el Canvas, pero la work page ya enlaza el workflow con `type: view` y un `output` nombrado: el dato debe salir del grafo (tool / `for` / puerto), no “porque haya un print”.

## Por qué importa

> [!warning] Impacto
> Sin un ejemplo vivo, el árbol y el «+» se entienden, pero no el valor del paquete (flujo → página). Si el print se confunde con la salida de la página, el modelo mental se rompe al componer herramientas.

## Propuesta

> [!tip] Qué haremos
>
> ### 1. Ejemplo canónico en el vault
> - Family: `Workspaces/GitHub/`
> - Workspace: **`Repositories List`** (carpeta + `workspace.json`)
> - Workflow: listar repositorios (lectura GitHub; reutilizar/adaptar lo de fixtures / panel previo)
> - Work page: **`Repositories List.workpage`** (o `repositories-list.workpage`) que embebe el workflow y muestra la lista
> - **Retirar** `Workspaces/Ejemplo/` del vault (el mínimo queda cubierto por creación guiada + tests/fixtures; un solo ejemplo “de verdad” evita dos historias)
>
> ### 2. Contrato de salida → work page (decisión de diseño)
> - El nodo **tool** (u otro nodo con puerto de datos) **ya produce** el resultado.
> - La work page pide ese resultado por **nombre de salida** (`output` en la ref), no por la presencia de un `print`.
> - `print` = inspección en el Canvas (opcional / depuración), no es el puente obligatorio hacia la página.
> - En el ejemplo: el flujo declara una salida clara (p. ej. `repositorios`) y la work page la referencia; si hace falta publicar a Base, eso es otro paso (progresivo), no requisito del primer listado en página.
>
> ### 3. Fuera de alcance inmediato
> - Rediseñar o eliminar el nodo `print` del catálogo (solo aclarar rol en docs + ejemplo).
> - UX nueva para “elegir puerto de la página” en el editor (si hace falta, ficha hermana).

## Ideas abiertas

> [!question] Por decidir al implementar
> - ¿Nombre de carpeta exacto: `Repositories List` vs `Repositories-list` vs español?
> - ¿El primer corte publica a `.base` o solo vista en work page (sin persistir)?
> - ¿Umbral / filtros (como el viejo “sin actividad”) o listado simple de repos del usuario?

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] Existe `Workspaces/GitHub/Repositories List/` (o nombre acordado) con manifiesto + workflow + work page
> - [ ] La work page muestra el listado usando la salida nombrada del flujo (sin depender de `print`)
> - [ ] `Ejemplo/` retirado del vault (o justificado si se conserva como esqueleto)
> - [ ] Docs (`Workflows en Canvas` / release-notes) apuntan al nuevo ejemplo
> - [ ] Contrato print vs output documentado en la ficha / docs
> - [ ] Probado en Obsidian con cuenta GitHub conectada
> - [ ] Sin JS/TS en el vault

## Plan / Tareas

> [!abstract] Pasos
>
> - [ ] Acordar nombre final y si el listado es “simple” o “sin actividad”
> - [ ] Montar workflow + work page bajo `GitHub/`
> - [ ] Quitar `Ejemplo/` y actualizar enlaces
> - [ ] Documentar contrato de outs
> - [ ] Verificar en Obsidian

## Verificación

> [!success] Antes de cerrar
> - [ ] Tests / fixtures siguen en verde
> - [ ] Build OK
> - [ ] Probado en Obsidian
> - [ ] Docs / changelog
> - [ ] Un solo ejemplo canónico en `Workspaces/`

## Documentación / Enlaces

> [!note] Enlaces
> [[Workspace - crear work page desde el árbol]] · [[Work page - página de herramienta con workflows]] · [[Parametrizar workflows desde las notas]] · fixtures `test/fixtures/workflows/repositorios-*.workflow`

## Implementación

> [!example]- Rellenar al terminar
>
> ### Resumen de lo implementado
>
> ### Archivos / commits / PR
>
> ### Decisiones y desviaciones
>
> ### Pendiente / seguimiento
>
> ### Fecha de cierre y versión
