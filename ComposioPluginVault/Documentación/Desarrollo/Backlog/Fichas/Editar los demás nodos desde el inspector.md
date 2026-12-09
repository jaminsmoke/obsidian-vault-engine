---
estado: Por hacer
prioridad: Alta
area: Workflows
categoria: UX/UI
tipo: Mejora
esfuerzo: L
orden: 625
creado: 2026-12-09
depende_de:
  - "[[Inspeccionar nodos y ejecuciones]]"
  - "[[Separar los formularios del inspector y conservar su edición]]"
propuesta: P93
origen: Pendiente de la ficha P84 (Inspeccionar nodos y ejecuciones, 0.5.8)
cssclasses:
  - backlog
---

# Editar los demás nodos desde el inspector

## Contexto / Problema

> [!info] Situación actual
> El inspector tiene formularios para evento, condición y Dataview. Desde 0.7.0 se puede editar el YAML de todos los nodos con **Editar nodo** en el `.workflow`. Configurar una herramienta, el origen de una lista o el nombre de una salida todavía exige conocer el esquema YAML.

## Por qué importa

> [!warning] Impacto
> Un formulario junto al grafo ayudaría a descubrir opciones válidas, corregir los argumentos y ejecutar otra vez manteniendo seleccionado el nodo.

## Propuesta

> [!tip] Qué haremos
> Reutilizar los formularios del inspector en el editor del workflow y añadir campos para los tipos que faltan. Empezar por `tool` con su selector de lectura, argumentos y paginación. Continuar con `for` (`path`), `return` (`name` y proyección a Base) y los demás tipos cuando se hayan validado sus campos en el parser. Conservar la edición YAML para configuraciones avanzadas.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] Las herramientas y los demás tipos pendientes se pueden configurar desde el nodo con campos validados.
> - [ ] Un valor inválido marca el campo y conserva el documento válido.
> - [ ] El guardado modifica la tarjeta seleccionada y conserva las aristas y los metadatos ajenos.
> - [ ] Los formularios existentes conservan los parámetros, referencias y valores predeterminados.
> - [ ] El guardado se bloquea mientras el workflow está en marcha.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Reutilizar el formulario común y una misma validación para el inspector y el editor.
> - [ ] Empezar por seleccionar la herramienta y editar los argumentos y la paginación.
> - [ ] Conectar la escritura al documento del editor, incluyendo deshacer y rehacer.
> - [ ] Probar la validación de los campos, el guardado y la ejecución en «Cobertura de herramientas» y «Repositories List».

## Verificación

> [!success] Antes de cerrar
> - [ ] Tests pasan
> - [ ] Build OK
> - [ ] Probado en Obsidian con captura
> - [ ] Docs / changelog actualizados
> - [ ] Revisión de seguridad (argumentos y claves en la interfaz)

## Documentación / Enlaces

> [!note] Enlaces
> - `src/modules/workspaces/workflows/ui/inspector/forms/`, `editor/inspector.ts`, `editor/document.ts` y `nodes/parse.ts`.
> - [[Inspeccionar nodos y ejecuciones]], [[Parametrizar workflows desde las notas]] y [[Evaluar un motor de grafo para los workflows]].

## Implementación

> [!example]- Rellenar al terminar
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
