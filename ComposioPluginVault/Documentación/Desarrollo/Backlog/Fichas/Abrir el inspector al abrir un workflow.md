---
estado: Por hacer
prioridad: Alta
area: Workflows
categoria: UX/UI
tipo: Bug
esfuerzo: S
orden: 665
creado: 2026-12-09
depende_de:
  - "[[Inspeccionar nodos y ejecuciones]]"
propuesta: P101
origen: Revisión del árbol de src con el usuario
cssclasses:
  - backlog
---

# Abrir el inspector al abrir un workflow

## Contexto / Problema

> [!info] Situación actual
> El inspector solo aparece si se pulsa **Inspeccionar** en una tarjeta o se lanza el comando **Inspeccionar el workflow del Canvas activo**. `plugin.inspectWorkflow()` (`src/main.ts`) crea el panel en el lateral derecho con `getRightLeaf`, cambia su vista y hace `revealLeaf`.
>
> Al abrir un `.workflow` no pasa nada: no hay escucha de `active-leaf-change` ni de `file-open`. Y cuando el panel se abre desde el comando, `revealLeaf` puede darle el foco al lateral mientras el Canvas queda en segundo plano, que es lo que se ve como «no se abre bien».

## Por qué importa

> [!warning] Impacto
> Revisar un workflow es el trabajo principal del plugin, y hoy empieza con dos pasos manuales. Si el panel no aparece, el usuario no sabe que existe.

## Propuesta

> [!tip] Qué haremos
> - Escuchar el cambio de hoja activa: si el archivo es un `.workflow` (o un `.canvas` dentro de `Workflows/`), abrir el inspector en el lateral derecho y fijar su destino a ese archivo, con el primer nodo seleccionado.
> - Abrirlo sin robar el foco: aparecer y revelar, sin activar la hoja.
> - Un ajuste para desactivarlo, y respetar que el usuario lo haya cerrado: no reabrir hasta que cambie el workflow activo.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] Abrir un workflow muestra el inspector con ese workflow cargado y un nodo seleccionado.
> - [ ] El Canvas conserva el foco y el teclado; no se abre una pestaña nueva cada vez.
> - [ ] Cerrar el panel no provoca que se vuelva a abrir solo, salvo al entrar en otro workflow.
> - [ ] Con otro tipo de archivo activo no se abre nada.
> - [ ] El ajuste permite apagar la apertura automática.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Añadir la escucha de `active-leaf-change` y la comprobación de extensión.
> - [ ] Separar «abrir» de «enfocar» en `inspectWorkflow`.
> - [ ] Recordar el cierre manual por sesión y por ruta.
> - [ ] Añadir el ajuste y su texto en español e inglés.
> - [ ] Probar con el Canvas de «Cobertura de herramientas».

## Verificación

> [!success] Antes de cerrar
> - [ ] Tests pasan
> - [ ] Build OK
> - [ ] Probado en Obsidian con captura
> - [ ] Docs / changelog actualizados
> - [ ] Revisión de seguridad (sin datos de la bóveda en el panel)

## Documentación / Enlaces

> [!note] Enlaces
> - `src/main.ts` (`inspectWorkflow`, `activateView`).
> - `src/modules/workspaces/workflows/ui/inspector/inspector.ts` (`setTarget`, `onOpen`).
> - [[Inspeccionar nodos y ejecuciones]], [[Ver la traza del nodo seleccionado en el Canvas]].

## Implementación

> [!example]- Rellenar al terminar
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
