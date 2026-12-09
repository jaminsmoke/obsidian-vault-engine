---
estado: Hecho
prioridad: Media
area: Seguridad
tipo: Seguridad
esfuerzo: M
orden: 100
creado: 2026-12-08
depende_de: []
propuesta: P7
origen: Revisión seguridad Composio 2026-12-08
cssclasses:
  - backlog
---

# Modo seguro para bloques en notas no confiables

> [!note] Release 0.5.13
> Cerrada en **0.5.13**. Decisiones: modo seguro ON en instalaciones nuevas y OFF al migrar; carpetas solo por ruta.

## Contexto / Problema

> [!info] Situación actual
> Los bloques de lectura y el código inline ejecutaban tools al abrir la nota; `confirm: false` saltaba la confirmación; `format: image` cargaba URLs externas sin permiso.

## Por qué importa

> [!warning] Impacto
> Una nota ajena podía leer APIs del usuario al abrirla o cargar un píxel de seguimiento (S4/S5).

## Propuesta

> [!tip] Qué hicimos
> Ajustes `modoSeguro`, `carpetasConfiables`, `permitirConfirmFalse`, `dominiosImagenPermitidos`. Fuera de carpetas de confianza: marcador «Cargar». Imágenes externas con permiso por host. `confirm: false` solo si el ajuste global lo permite.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Con el modo seguro activo, abrir una nota con bloques `composio` no lanza ninguna llamada hasta pulsar «Cargar».
> - [x] Un bloque con `confirm: false` sigue pidiendo confirmación si el ajuste global no lo permite.
> - [x] `format: image` con una URL externa muestra un aviso o un marcador en lugar de cargarla.
> - [x] Los workflows siguen siendo solo de lectura (manuales).
> - [x] Las carpetas de confianza solo se configuran en Ajustes y ningún contenido de nota puede alterarlas (test).
> - [x] Con el modo seguro desactivado, el comportamiento es idéntico al actual.
> - [x] Un bloque inline y un bloque de código se comportan igual en una carpeta no confiable.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Ajustes y `src/core/security/policy/safe-mode.ts`.
> - [x] Gates en bloques e inline; imágenes; `confirm: false`.
> - [x] Tests y docs.
> - [x] Prueba manual en Obsidian.

## Verificación

> [!success] Antes de cerrar
> - [x] Tests pasan
> - [x] Build OK
> - [x] Probado en Obsidian
> - [x] Docs / changelog actualizados
> - [x] Revisión de seguridad (si aplica)

## Documentación / Enlaces

> [!note] Enlaces
> - [[Seguridad]] y [[Panel y uso]]
> - Relacionadas: [[Imponer límites de toolkits y escritura en el servidor]] y [[Registrar un log de ejecuciones en memoria]]

## Implementación

> [!example]- Resumen
>
> ### Resumen de lo implementado
> Modo seguro con carpetas de confianza, bloqueo de imágenes externas y `confirm: false` condicionado a Ajustes. Bloques e inline muestran «Cargar» fuera de carpetas confiables.
>
> ### Archivos / commits / PR
> `src/core/security/policy/safe-mode.ts`, `main.ts`, `base.ts`, `values.ts`, `collections.ts`, `settings.ts`, `settings-mapping.ts`, `composio.ts`, estilos, tests, Seguridad, Panel y uso, release-notes.
>
> ### Decisiones y desviaciones
> Nuevos vaults: ON; existentes: OFF. Solo rutas (no etiquetas). Prueba manual: 2 gates (bloque+inline) en nota no confiable; imagen bloqueada hasta permitir host; UI de Ajustes completa.
>
> ### Pendiente / seguimiento
> Ninguno.
>
> ### Fecha de cierre y versión
> 2026-12-08 · 0.5.13
