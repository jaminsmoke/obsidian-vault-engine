---
estado: Hecho
prioridad: Alta
area: Workflows
categoria: UX/UI
tipo: Mejora
esfuerzo: L
orden: 625
creado: 2026-12-09
cerrado: 2026-12-09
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
> - [x] Las herramientas y los demás tipos pendientes se pueden configurar desde el nodo con campos validados.
> - [x] Un valor inválido marca el campo y conserva el documento válido.
> - [x] El guardado modifica la tarjeta seleccionada y conserva las aristas y los metadatos ajenos.
> - [x] Los formularios existentes conservan los parámetros, referencias y valores predeterminados.
> - [x] El guardado se bloquea mientras el workflow está en marcha.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Reutilizar el formulario común y una misma validación para el inspector y el editor.
> - [x] Empezar por seleccionar la herramienta y editar los argumentos y la paginación.
> - [x] Conectar la escritura al documento del editor, incluyendo deshacer y rehacer.
> - [x] Probar la validación de los campos, el guardado y la ejecución en «Cobertura de herramientas» y «Repositories List».

## Verificación

> [!success] Antes de cerrar
> - [x] Tests pasan
> - [x] Build OK
> - [x] Probado en Obsidian con captura
> - [x] Docs / changelog actualizados
> - [x] Revisión de seguridad (argumentos y claves en la interfaz)

> [!success] Comprobación en Obsidian
> El editor y el inspector lateral mostraron formularios para evento, herramienta, condición, Dataview, `for`, `call`, Templater, `print` y `return`. La herramienta listó 888 opciones de lectura y conservó cuenta, argumentos y paginación. Vaciar `paginate.path` mostró el error y no escribió el archivo; guardar `per_page` y `pageSize` actualizó solo esa tarjeta y mantuvo las dos aristas y `metadata.revision`. El botón de guardado quedó deshabilitado durante una ejecución y volvió a habilitarse al terminar. 691 pruebas, build y lint en verde.

## Documentación / Enlaces

> [!note] Enlaces
> - `src/modules/workspaces/workflows/ui/inspector/forms/`, `editor/inspector.ts`, `editor/document.ts` y `nodes/parse.ts`.
> - [[Inspeccionar nodos y ejecuciones]], [[Parametrizar workflows desde las notas]] y [[Evaluar un motor de grafo para los workflows]].

## Implementación

> [!example]- Implementación en 0.7.3
> Los formularios del inspector se reutilizan en el editor mediante `renderNodeForm`. Se añadieron formularios para `tool` (selector de lectura, cuenta, argumentos y paginación), `for`, `return` (nombre y proyección a Base), `call`, Templater y `print`. Cada formulario valida con el parser antes de guardar; el editor aplica el cambio con `patchNode`, que conserva aristas, metadatos y el historial de deshacer. La edición YAML sigue disponible para configuraciones avanzadas.
