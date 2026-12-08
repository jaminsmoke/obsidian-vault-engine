---
estado: Por hacer
prioridad: Media
area: Desarrollo
tipo: Deuda técnica
esfuerzo: L
orden: 370
creado: 2026-12-08
depende_de:
  - "[[Cobertura de Canvas y workspaces]]"
propuesta: P42
origen: Módulos de UI, frames y plugin sin test hermano ni exención revisada
cssclasses:
  - backlog
---

# Cobertura de UI y frames

## Contexto / Problema

> [!info] Situación actual
> La política SourceSide deja exentos, por ahora, los módulos que dependen de Obsidian o del DOM. Pero la lista de “sin test hermano” mezcla huecos reales con exenciones que nunca se han revisado una por una:
>
> - `src/ui/**` (vista, ajustes, modales, document bar, onboarding).
> - `src/frames/render/**`, `src/frames/load/**`, `src/frames/form/**` y la mayoría de `src/frames/*`.
> - `src/plugin/**` (caché de catálogo, imágenes externas, ajustes, inline render).
> - `src/lib/vault-path.ts` (adaptador de `normalizePath` y `Vault`).
> - `src/workflows/ui/**`, `workpage/view.ts` y `storage/vault.ts`.
> - `src/main.ts`.
>
> El inventario está en [[Documentación/Desarrollo/Arquitectura/Tests/Cobertura actual|Cobertura actual]], pero no distingue con precisión qué parte es lógica pura extraíble y qué parte es UI que solo se puede probar a mano.

## Por qué importa

> [!warning] Impacto
> - Sin esta revisión, la lista de huecos no sirve para decidir: parece que falta cobertura en todas partes y no se sabe dónde merece la pena invertir.
> - Hay lógica de decisión escondida en UI (validaciones, estados, formato, condiciones de seguridad) que sí se podría probar si se extrae.
> - La UI cambia a menudo; sin una frontera clara, cada cambio vuelve a abrir la duda de si hacía falta test.
> - El objetivo no es testear Obsidian, sino dejar de confundir “no probado” con “no probable”.

## Propuesta

> [!tip] Qué haremos
> Hacer una auditoría módulo a módulo y cerrar una de estas tres decisiones para cada uno:
>
> 1. **Extraer lógica pura** a `lib/`, `payload/` o al módulo de dominio, y añadir test hermano a la parte extraída.
> 2. **Mantener exento** con un motivo concreto (DOM, ciclo de vida, integración con Obsidian) anotado en la cobertura.
> 3. **Añadir test de integración ligero** solo si no necesita una bóveda real.
>
> Priorizar los módulos con más lógica condicional: `ui/settings` (validación y mapeo), `ui/view` (estado de conexiones), `frames/load` y `frames/form` (normalización), `plugin/catalog-cache` y `plugin/external-images` (reglas de seguridad), y `workflows/ui` (estado de tarjetas).

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] Cada módulo de `ui/`, `frames/`, `plugin/`, `lib/vault-path.ts`, `workflows/ui/`, `workpage/view.ts`, `storage/vault.ts` y `main.ts` tiene una decisión anotada: test hermano, extracción o exención.
> - [ ] Las extracciones tienen su test hermano y no cambian el comportamiento.
> - [ ] [[Documentación/Desarrollo/Arquitectura/Tests/Cobertura actual|Cobertura actual]] distingue huecos reales de exenciones revisadas.
> - [ ] No se mockea Obsidian si la lógica se puede sacar a un módulo puro.
> - [ ] `bun test`, `bun run build` y `bun run lint` pasan.
> - [ ] Sin cambios funcionales no intencionados.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Inventariar los módulos de UI/frames/plugin y sus dependencias.
> - [ ] Marcar candidatos claros de extracción pura.
> - [ ] Extraer y probar los de mayor riesgo (seguridad, validación, estado).
> - [ ] Revisar `lib/vault-path.ts`: probar con un mock aislado o extraer la lógica de carpetas a un módulo puro.
> - [ ] Anotar las exenciones con motivo.
> - [ ] Actualizar la cobertura y enlazar las extracciones.
> - [ ] Verificar tests, build y lint.

## Verificación

> [!success] Antes de cerrar
> - [ ] No queda ningún módulo de la lista sin decisión.
> - [ ] Las extracciones no rompen la UI ni el build.
> - [ ] Los tests nuevos no dependen de una bóveda real.
> - [ ] Cobertura actualizada y legible.
> - [ ] Sin cambios de comportamiento no intencionados.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Arquitectura/Tests/Tests|Política de tests]].
> - [[Documentación/Desarrollo/Arquitectura/Tests/Cobertura actual|Cobertura actual]].
> - [[Documentación/Desarrollo/Arquitectura/Arquitectura|Arquitectura]].
> - Anterior: [[Documentación/Desarrollo/Backlog/Fichas/Cobertura de Canvas y workspaces|P41]].
> - Relacionadas: [[Documentación/Desarrollo/Backlog/Fichas/Política de tests SourceSide y Source Mirror|P38]], [[Documentación/Desarrollo/Backlog/Fichas/Higiene de src tras monolitos e i18n|P28]].

## Implementación

> [!example]- Implementación
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
