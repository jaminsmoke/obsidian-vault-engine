---
estado: Por hacer
prioridad: Baja
area: Workflows
tipo: Investigación
esfuerzo: L
orden: 655
creado: 2026-12-09
depende_de:
  - "[[Extensión .workflow para workflows]]"
  - "[[Workspace - contenido progresivo desde el árbol]]"
propuesta: P99
origen: Pendiente de P18 y P24
cssclasses:
  - backlog
---

# Plantillas y editor visual de workflows

## Contexto / Problema

> [!info] Situación actual
> Un `.workflow` se abre con la vista Canvas nativa y el «+» del workspace crea un archivo mínimo vacío. Para tener un workflow que haga algo hay que añadir tarjetas, escribir el bloque `composio-workflow` de cada una y conectarlas a mano. No hay plantillas, ni un formulario que genere el grafo, ni ayuda para saber qué nodo falta.
>
> El selector de nodos de la paleta ya agrupa los tipos y las herramientas de lectura.

## Por qué importa

> [!warning] Impacto
> Crear el primer workflow es la parte más difícil del producto y no tiene ayuda. Cada ejemplo de la bóveda se escribió a mano, y un nodo mal escrito se descubre al ejecutar.

## Propuesta

> [!tip] Qué haremos
> Estudiar el camino más barato antes de construir un editor:
>
> - Plantillas de workflow (listado, evento, archivado) que generen tarjetas ya conectadas y con identificadores únicos.
> - Validación visible en el Canvas: marcar el nodo incompleto o desconectado.
> - Editor propio solo si el Canvas nativo no alcanza.
>
> No se implementa nada en esta ficha: sale una decisión y, si toca, fichas nuevas.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] Hay una comparativa entre Canvas nativo, plantillas y editor propio, con coste y riesgo.
> - [ ] Se decide el siguiente paso y su orden.
> - [ ] Las fichas nuevas están creadas si se aprueban.
> - [ ] Sin cambios de código.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Revisar qué ofrece ya la vista Canvas (selección, creación, validación).
> - [ ] Definir dos o tres plantillas útiles y su contenido.
> - [ ] Estimar el editor propio y descartarlo o aprobarlo.
> - [ ] Registrar la decisión.

## Verificación

> [!success] Antes de cerrar
> - [ ] Comparativa escrita
> - [ ] Decisión registrada
> - [ ] Sin cambios de código

## Documentación / Enlaces

> [!note] Enlaces
> - [[Extensión .workflow para workflows]], [[Workspace - contenido progresivo desde el árbol]].
> - `src/modules/workspaces/workflows/canvas/insert.ts`, `canvas/placement.ts`, `nodes/library.ts`.
> - [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]].

## Implementación

> [!example]- Rellenar al terminar
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
