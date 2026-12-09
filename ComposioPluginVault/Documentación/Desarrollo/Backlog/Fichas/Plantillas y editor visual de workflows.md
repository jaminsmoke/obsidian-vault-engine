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
> El «+» del workspace crea un documento mínimo que desde 0.7.0 abre el editor visual integrado. Se pueden añadir y conectar nodos desde el propio archivo. Para empezar con un patrón recurrente, todavía hay que construirlo desde el grafo vacío o copiar un ejemplo existente.

## Por qué importa

> [!warning] Impacto
> Una plantilla daría un punto de partida reproducible para los primeros workflows y dejaría visibles los parámetros y conexiones que todavía deben configurarse.

## Propuesta

> [!tip] Qué haremos
> Evaluar plantillas compatibles con el editor de P103. Definir dos o tres grafos pequeños, como un listado de lectura, una condición con dos ramas y un evento con una salida. Precisar qué se genera en el workspace y cómo se eligen identificadores sin colisiones.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] El editor de los archivos `.workflow` ya está integrado (P103).
> - [ ] Hay dos o tres plantillas candidatas con entradas, salidas y pasos predefinidos.
> - [ ] Queda decidido dónde se ofrecen, cómo se editan después y cómo validarlas con documentos existentes.
> - [ ] Se crean fichas de implementación para las plantillas aprobadas.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Extraer patrones de los workflows de ejemplo del vault.
> - [ ] Probar los documentos candidatos con el parser y el editor.
> - [ ] Estimar el selector de plantillas y registrar la decisión.

## Verificación

> [!success] Antes de cerrar
> - [ ] Ejemplos y flujo de creación definidos.
> - [ ] Decisión registrada en esta ficha.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Extensión .workflow para workflows]], [[Workspace - contenido progresivo desde el árbol]] y [[Evaluar un motor de grafo para los workflows]].
> - `src/modules/workspaces/packages/lifecycle/create.ts`, `workflows/nodes/library.ts` y `workflows/editor/`.

## Implementación

> [!example]- Rellenar al terminar
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
