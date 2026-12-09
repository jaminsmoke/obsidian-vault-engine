---
estado: Por hacer
prioridad: Baja
area: Workflows
tipo: Investigación
esfuerzo: L
orden: 540
creado: 2026-12-09
depende_de:
  - "[[Revisar eventos y triggers de workflows]]"
propuesta: P76
origen: P71; file-open, interval y schedule quedan fuera del MVP
cssclasses:
  - backlog
---

# Otros triggers de workflow

## Contexto / Problema

> [!info] Situación actual
> El MVP cubre manual, page-open y custom. Hay más eventos posibles: abrir un archivo, crear/modificar una nota, un intervalo o una hora concreta.
>
> No todos encajan igual: algunos pueden dispararse muchas veces y otros requieren un scheduler que viva mientras Obsidian esté abierto.

## Por qué importa

> [!warning] Impacto
> - `file-open` y `file-modify` pueden ser útiles para paneles contextuales.
> - `interval`/`schedule` pueden refrescar datos, pero multiplican llamadas y riesgo de solapamiento.
> - Sin diseño, cada trigger nuevo duplicaría guards y registro.

## Propuesta

> [!tip] Qué haremos
> - Estudiar, no implementar todavía:
>   - `file-open`: al abrir una nota que cumpla ruta/glob/tag.
>   - `file-modify`: al guardar una nota; exige debounce y dedup.
>   - `interval`: cada N minutos con `registerInterval`; mínimo y tope.
>   - `schedule`: hora concreta; solo con Obsidian abierto.
> - Reutilizar el registro de eventos y el guard de ejecución de P72–P75.
> - Cada trigger debe declarar su política de repetición y si puede ejecutar sin clic.
> - Cada disparador aprobado debe declarar su nombre visible, icono, configuración inicial, datos que aporta y cómo se verá junto a los disparadores existentes. Usar [[Distinguir los disparadores en el editor de workflows|P109]] como referencia visual.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] Hay una comparativa de coste/riesgo por trigger.
> - [ ] Se decide cuáles entran y en qué orden.
> - [ ] Cada uno tiene ficha propia si se aprueba.
> - [ ] No se implementa nada en esta ficha.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Revisar APIs de Obsidian para file-open/modify e interval.
> - [ ] Definir dedup, debounce y límites.
> - [ ] Revisar el impacto en page-open y snapshots.
> - [ ] Decidir el siguiente trigger.

## Verificación

> [!success] Antes de cerrar
> - [ ] Comparativa escrita.
> - [ ] Decisión registrada.
> - [ ] Sin cambios de código.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Backlog/Fichas/Revisar eventos y triggers de workflows|P71]].
> - [[Documentación/Desarrollo/Backlog/Fichas/Evento page-open en work pages|P74]].
> - [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]].

## Implementación

> [!example]- Rellenar al terminar
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
