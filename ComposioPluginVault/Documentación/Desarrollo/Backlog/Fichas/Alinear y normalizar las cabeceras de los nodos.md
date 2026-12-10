---
estado: Hecho
prioridad: Alta
area: Workflows
categoria: UX/UI
tipo: Mejora
esfuerzo: M
orden: 710
creado: 2026-12-09
cerrado: 2026-12-10
depende_de:
  - "[[Diseñar una cabecera por tipo de nodo]]"
  - "[[Distinguir los disparadores en el editor de workflows]]"
propuesta: P112
origen: Revisión visual de la versión 0.7.12 con el usuario
cssclasses:
  - backlog
---

# Alinear y normalizar las cabeceras de los nodos

## Contexto / Problema

Las cabeceras comparten ancho, pero su altura depende de las líneas de texto que tenga cada nodo. El icono y el bloque de texto se centran según esa altura. Por eso cambian de posición entre un nodo sin resumen y un evento que muestra también su nombre registrado. Incluso dos nodos colocados a la misma altura tienen el divisor y la primera fila de puertos a distintos niveles.

## Propuesta

Definir una sola geometría de cabecera para todos los tipos. Fijar ancho, alto, márgenes y posición del divisor. Usar el mismo tamaño y anclaje para los iconos y las mismas coordenadas, tamaños e interlineado para título, subtítulo y anotación. Las líneas opcionales reservan su espacio sin texto de relleno. El cuerpo puede crecer según los puertos y el estado. Ajustar la altura común con una muestra real antes de fijarla.

## Criterios de aceptación

- [x] En un mismo grafo, las cabeceras de los diez tipos tienen las mismas dimensiones a igual zoom, incluso con una, dos o tres líneas.
- [x] Al situar dos nodos en la misma coordenada vertical, coinciden el icono, la línea del título y el divisor. Los colores por tipo y las diferencias entre disparadores siguen siendo reconocibles.
- [x] Los textos largos conservan su información completa en el tooltip. El evento personalizado muestra su nombre registrado y el inicio legado mantiene su indicación.
- [x] La geometría se comprueba en tema claro y oscuro, al 100 % y con el grafo encuadrado. Arrastrar desde la cabecera y conectar en los pines funciona con documentos existentes.

## Verificación

Las cabeceras usan una altura de 62 píxeles lógicos y reservan tres filas. El icono se alinea con el título y el divisor mantiene la misma posición para todos los tipos.

En Obsidian se comprobó una muestra de 13 nodos con los diez tipos y cuatro variantes de inicio. Se comparó la geometría en los temas claro y oscuro, al 100 % y con el grafo encuadrado. El título largo apareció completo al pasar el puntero. El arrastre desde la cabecera y la conexión entre los pines de Consulta y Bucle se guardaron en el archivo de la muestra. Los workflows existentes de GitHub y Dataview se abrieron con el editor listo y conservaron su contenido.

## Enlaces

- `src/modules/workspaces/workflows/editor/wasm/native/header.cpp` y `graph.cpp`.
- [[Diseñar una cabecera por tipo de nodo]], [[Distinguir los disparadores en el editor de workflows]] y [[Revisar el catálogo y el propósito de los nodos de workflow]].
