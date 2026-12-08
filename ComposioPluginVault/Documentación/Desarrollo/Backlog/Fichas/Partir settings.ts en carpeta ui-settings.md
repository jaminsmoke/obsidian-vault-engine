---
estado: Hecho
prioridad: Alta
area: Desarrollo
tipo: Deuda técnica
esfuerzo: M
orden: 197
creado: 2026-12-08
depende_de:
  - "[[Higiene de src tras monolitos e i18n]]"
  - "[[Partir los monolitos base.ts y panel.ts e internacionalizar]]"
propuesta: P30
origen: settings.ts ~724 líneas tras P16/P28/P29; siguiente monolito de UI
cssclasses:
  - backlog
---

# Partir settings.ts en carpeta ui/settings

> [!success] Hecho 2026-12-08
> Fase 1: módulos bajo `ui/settings/`. Fase 2: **sin barrel** — clase en `ui/settings/tab.ts`; no existe `ui/settings.ts` ni `index` que acumule código. El mismo patrón para el panel queda en ficha aparte (no reabrir esta).

## Contexto / Problema

> [!info] Situación
> `src/ui/settings.ts` (~724 líneas) concentraba definiciones, tarjeta de estado, clave, user id y diagnóstico. Tras la fase 1 quedó un `settings.ts` fino junto a la carpeta: barrel/clase hermanada con riesgo de volver a engordar.

## Por qué importa

> [!warning] Impacto
> Archivos navegables; facilita [[Ajustes con colores del tema y secciones colapsables]] y fichas que añaden filas a Ajustes. Sin archivo hermano fuera de la carpeta, el entrypoint no vuelve a ser monolito por inercia.

## Propuesta

> [!tip] Qué haremos
>
> ### Fase 1 — extracción
> Módulos `helpers` / `definitions` / `status` / `connection` con `this: ComposioSettingTab`.
>
> ### Fase 2 — sin barrel
> Clase en `ui/settings/tab.ts`. Imports: `./ui/settings/tab`. **Prohibido** `ui/settings.ts` o `settings/index.ts` de reexport. Panel (`panel.ts` + `panel/`) se trata en otro ítem.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Ningún archivo de `ui/settings/` supera 800 líneas
> - [x] No existe `src/ui/settings.ts` ni barrel `index` en la carpeta
> - [x] `main.ts` importa `./ui/settings/tab`
> - [x] Tests, lint y build en verde
> - [x] [[Documentación/Desarrollo|Desarrollo]] describe solo `ui/settings/`
> - [x] Hallazgos de i18n del diagnóstico aplicados (fase 1+)

## Plan / Tareas

> [!abstract] Pasos
>
> - [x] Fase 1 — extracción a carpeta
> - [x] Fase 2 — `tab.ts`, borrar `settings.ts`, actualizar imports y docs
> - [x] Nota: panel sin barrel → ítem futuro, no esta ficha

## Verificación

> [!success] Antes de cerrar
> - [x] Tests pasan
> - [x] Build OK
> - [x] Lint OK
> - [x] Docs actualizados

## Documentación / Enlaces

> [!note] Enlaces
> [[Partir los monolitos base.ts y panel.ts e internacionalizar]] · [[Higiene de src tras monolitos e i18n]] · [[Ajustes con colores del tema y secciones colapsables]] · [[Asistente de primera vez y tarjeta de seguridad]] · [[Cuentas conectadas y Desconectar todo en Ajustes]] · [[Documentación/Desarrollo|Desarrollo]]

## Implementación

> [!example]- Cierre · 2026-12-08
>
> ### Resumen
> `ui/settings/{tab,helpers,definitions,status,connection}.ts`. Entry: `./ui/settings/tab`.
>
> ### Archivos
> Eliminado `src/ui/settings.ts`. Actualizados `main.ts`, módulos internos, Desarrollo.
>
> ### Decisiones
> Fase 1 usó barrel temporal (como panel). Fase 2 lo elimina a propósito. **Panel** (`ui/panel.ts` + `ui/panel/`): mismo criterio en ficha nueva cuando toque; no mezclar aquí.
>
> ### Hallazgos (fase 1, ya aplicados / seguimiento)
> - Fila clave y diagnóstico vía `t()` / `diag.*`.
> - Doble `validateProjectKey` (guardar vs probar) → [[Asistente de primera vez y tarjeta de seguridad]].
>
> ### Versión
> Post-0.5.27 (estructura; sin release dedicado).
