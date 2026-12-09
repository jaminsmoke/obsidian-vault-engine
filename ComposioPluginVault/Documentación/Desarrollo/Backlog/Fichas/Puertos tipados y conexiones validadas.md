---
estado: Por hacer
prioridad: Baja
area: Workflows
tipo: Mejora
esfuerzo: M
orden: 685
creado: 2026-12-09
depende_de:
  - "[[Reorganizar canvas y nodos como node graph]]"
  - "[[Dar a los nodos un aspecto de grafo como Unreal]]"
propuesta: P105
origen: Revisión del árbol de src con el usuario
cssclasses:
  - backlog
---

# Puertos tipados y conexiones validadas

## Contexto / Problema

> [!info] Situación actual
> Las aristas de un workflow se validan por forma: el motor recorre el grafo desde el evento y sigue las conexiones, pero una arista puede unir cualquier tarjeta con cualquier otra. Los puertos del nodo son etiquetas de texto (`renderNodePorts`); no declaran un tipo ni un número de conexiones permitido. Un `print` puede alimentarse de un nodo que no devuelve nada y el fallo aparece al ejecutar.

## Por qué importa

> [!warning] Impacto
> En un editor de grafos, la conexión incorrecta debe rechazarse al dibujarla. Hoy se descubre al ejecutar, y con workflows llamados el mensaje llega desde otro archivo.

## Propuesta

> [!tip] Qué haremos
> - Declarar en cada tipo de nodo sus salidas con nombre y tipo (`datos`, `error`, `vacío`, `evento`) y sus entradas.
> - Rechazar una arista que una un tipo con otro, con un aviso que diga puerto y motivo.
> - Mostrar el tipo en el puerto de la tarjeta, con color y forma.
> - Validar el documento al guardar y avisar de las aristas inválidas que ya existan.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] Conectar un puerto incompatible muestra el motivo y no crea la arista.
> - [ ] Una arista válida da el mismo resultado que hoy.
> - [ ] Un workflow antiguo con aristas raras se puede abrir, con aviso y sin romperse.
> - [ ] El tipo del puerto se ve en la tarjeta.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Definir el catálogo de puertos por tipo de nodo.
> - [ ] Añadir la validación al insertar y al guardar.
> - [ ] Estilar el puerto con su tipo.
> - [ ] Tests de conexiones válidas e inválidas.

## Verificación

> [!success] Antes de cerrar
> - [ ] Tests pasan
> - [ ] Build OK
> - [ ] Probado en Obsidian con captura
> - [ ] Docs / changelog actualizados

## Documentación / Enlaces

> [!note] Enlaces
> - `src/modules/workspaces/workflows/canvas/graph.ts`, `canvas/insert.ts`, `nodes/outputs.ts`, `ui/card/appearance.ts`.
> - [[Reorganizar canvas y nodos como node graph]], [[Dar a los nodos un aspecto de grafo como Unreal]].

## Implementación

> [!example]- Rellenar al terminar
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
