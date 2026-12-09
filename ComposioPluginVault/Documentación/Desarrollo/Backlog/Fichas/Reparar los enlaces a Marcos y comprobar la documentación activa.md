---
estado: Hecho
prioridad: Media
area: Documentación
tipo: Deuda técnica
esfuerzo: S
orden: 580
creado: 2026-12-09
cerrado: 2026-12-09
depende_de:
  - "[[Revisión masiva de documentación]]"
propuesta: P84
origen: Revisión técnica de la versión 0.6.2
cssclasses:
  - backlog
---

# Reparar los enlaces a Marcos y comprobar la documentación activa

## Contexto / Problema

> [!info] Situación actual
> El índice de Obsidian reportó 35 referencias sin resolver a `[[Bloques]]` en documentación fuera del catálogo. La estructura actual tiene el índice `Marcos/Marcos.md`. El Canvas «Revisión de marcos» también devuelve tres destinos sin resolver que hay que comprobar por separado.

## Por qué importa

> [!warning] Impacto
> Las guías de integración enlazan a un nombre anterior, desde el que ya no se llega a los marcos. Los cambios de nombres pueden volver a romper la navegación sin señal en las comprobaciones actuales.

## Propuesta

> [!tip] Qué haremos
> Apuntar los enlaces a su destino canónico. Cuando el texto deba seguir diciendo «Bloques», conservar ese texto mediante un enlace con etiqueta. Verificar los destinos del Canvas en Obsidian y dejar una comprobación repetible para la documentación activa.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Los enlaces activos a Marcos resuelven desde las guías de GitHub, Gmail, Google y Notion.
> - [x] El Canvas de revisión abre sus referencias. Las fichas históricas preservan el texto y sus enlaces siguen siendo navegables.
> - [x] La comprobación distingue los enlaces activos rotos de ejemplos de sintaxis o referencias históricas intencionadas.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Agrupar destinos repetidos, corregir las referencias y repetir el inventario de enlaces de Obsidian.

## Verificación

> [!success] Antes de cerrar
> - [x] Pruebas y comprobaciones del cambio registradas.

## Documentación / Enlaces

> [!note] Enlaces
> - `ComposioPluginVault/Documentación/Desarrollo/Conexiones/GitHub/GitHub.md:11`.
> - [[Documentación/Desarrollo/Marcos/Marcos|Marcos]] y [[Documentación/Desarrollo/Marcos/Revisión de marcos.canvas|Canvas de revisión]].

## Implementación

> [!example]- Implementación en 0.6.10
> Se actualizaron 35 enlaces en 23 notas y se hizo explícito el destino del título en el Canvas de revisión. Obsidian devolvió cero enlaces sin resolver en la documentación activa y confirmó los dos nodos de archivo del Canvas. Comprobación reproducible en Agents.md. 668 pruebas, build y lint en verde.
