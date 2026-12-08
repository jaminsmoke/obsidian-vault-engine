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
> Misma forma que el panel: clase fina + módulos con `this: ComposioSettingTab`. Import público `./ui/settings` intacto.

## Contexto / Problema

> [!info] Situación
> `src/ui/settings.ts` (~724 líneas) concentraba definiciones, tarjeta de estado, clave, user id y diagnóstico.

## Por qué importa

> [!warning] Impacto
> Archivos navegables; facilita [[Ajustes con colores del tema y secciones colapsables]] y fichas que añaden filas a Ajustes.

## Propuesta

> [!tip] Qué haremos
> Extraer `src/ui/settings/` con barrel en `ui/settings.ts`.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Ningún archivo de `ui/settings/` supera 800 líneas (máx. ~237)
> - [x] Import `ComposioSettingTab` desde `./ui/settings` sin cambio en `main.ts`
> - [x] Tests, lint y build en verde
> - [x] [[Documentación/Desarrollo|Desarrollo]] menciona `ui/settings/`
> - [x] Hallazgos anotados abajo

## Plan / Tareas

> [!abstract] Pasos
>
> - [x] Inventario y extracción `helpers` / `definitions` / `status` / `connection`
> - [x] Clase fina + asignaciones de campo
> - [x] Docs + verificación

## Verificación

> [!success] Antes de cerrar
> - [x] Tests pasan
> - [x] Build OK
> - [x] Lint OK
> - [ ] Probado en Obsidian (Ajustes) — smoke manual pendiente al actualizar el plugin
> - [x] Docs actualizados

## Documentación / Enlaces

> [!note] Enlaces
> [[Partir los monolitos base.ts y panel.ts e internacionalizar]] · [[Higiene de src tras monolitos e i18n]] · [[Ajustes con colores del tema y secciones colapsables]] · [[Asistente de primera vez y tarjeta de seguridad]] · [[Cuentas conectadas y Desconectar todo en Ajustes]] · [[Documentación/Desarrollo|Desarrollo]]

## Implementación

> [!example]- Cierre · 2026-12-08
>
> ### Resumen
> `ui/settings.ts` (~102) + `helpers` / `definitions` / `status` / `connection`.
>
> ### Archivos
> `src/ui/settings.ts`, `src/ui/settings/{helpers,definitions,status,connection}.ts`, Desarrollo, esta ficha.
>
> ### Decisiones
> Barrel en `ui/settings.ts` (como `panel.ts`), no `settings/tab.ts`.
>
> ### Hallazgos al partir
> - Nombre de fila **"Project API key"** sigue hardcodeado en inglés (no pasa por `t()`).
> - Diagnóstico mezcla literales EN (`Base URL:`, `User ID:`, …) con claves `diag.*`.
> - Default `obsidian-user` y badge `basic_text` son literales conscientes; candidatos a constantes compartidas si se tocan otra vez.
> - Validación de clave al guardar (`finishProjectValidation`) y «Probar conexión» duplican la llamada a `validateProjectKey` con UX distinta — candidato a unificar en seguimiento / tarjeta de seguridad.
>
> ### Pendiente
> Smoke en Obsidian al desplegar. P12 y fichas de Ajustes siguen aparte.
>
> ### Versión
> Tras 0.5.27 (cambio de estructura; sin release dedicado aún).
