---
estado: Hecho
prioridad: Media
area: Workflows
categoria: UX/UI
tipo: Mejora
esfuerzo: M
orden: 715
creado: 2026-12-09
cerrado: 2026-12-10
depende_de:
  - "[[Revisar el catálogo y el propósito de los nodos de workflow]]"
propuesta: P113
origen: Revisión P110 del catálogo y los workflows de ejemplo
cssclasses:
  - backlog
---

# Aclarar los nombres y resúmenes de los nodos

## Contexto / Problema

La paleta presenta «Mostrar resultado» y «Devolver resultado» sin destacar sus destinos. `print` carece de resumen en el grafo. `tool` muestra el identificador de Composio y, si está configurada, la cuenta. `set` muestra el literal asignado, aunque lo útil en el grafo es reconocer la variable. El comportamiento de los diez tipos está registrado en P110.

## Propuesta

Aplicar la tabla de P110 a la paleta, los títulos de tipo y los resúmenes. Empezar por distinguir **Mostrar en el workflow** y **Publicar salida del workflow**, reconocer la app y acción de Composio y mostrar el nombre de la variable en `set`. Priorizar metadatos de configuración y mantener valores de datos y referencias de cuenta en el inspector. Actualizar la tabla de la guía de workflows para incluir `set` y explicar qué dato pasa al siguiente nodo.

## Criterios de aceptación

- [x] Con una muestra que contiene `print` y `return`, se entiende cuál solo presenta y cuál publica un nombre que otro flujo o panel puede consumir. El formato y el nombre de salida son visibles en el grafo.
- [x] La familia de herramientas permite distinguir acción de Composio, consulta Dataview y creación con Templater. Si falta el nombre de catálogo, el identificador de la acción sirve como respaldo.
- [x] El resumen de un `set` identifica la variable y el de un `event` su disparador. Los resúmenes no muestran valores literales ni identificadores de cuenta.
- [x] Los cambios se verifican sobre los ejemplos de P110. Se conservan los tipos serializados, los títulos personalizados y el significado de entradas y salidas.

## Verificación

En Obsidian se comprobaron las diez entradas de la paleta y las cabeceras de una muestra basada en los ejemplos de P110. La muestra ejecutó localmente un evento, asignó una variable, registró la salida `resultado` y mostró el mismo valor en el nodo siguiente. También se abrieron los tres workflows del vault y las dos muestras de repositorios. Los cinco archivos conservaron su contenido.

La guía de workflows explica qué dato pasa al siguiente nodo y en qué casos la información queda disponible para otro workflow o panel.

## Enlaces

- [[Revisar el catálogo y el propósito de los nodos de workflow]], [[Alinear y normalizar las cabeceras de los nodos]] y [[Guardar variables dentro del workflow]].
