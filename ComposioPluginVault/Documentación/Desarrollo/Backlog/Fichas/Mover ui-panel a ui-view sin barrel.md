---
estado: Hecho
prioridad: Alta
area: Desarrollo
tipo: Deuda técnica
esfuerzo: M
orden: 198
creado: 2026-12-08
completado: 2026-12-08
depende_de:
  - "[[Partir settings.ts en carpeta ui-settings]]"
propuesta: P31
origen: ui/panel barrel + nombre genérico vs terminología Obsidian (ItemView / leaf / ribbon)
cssclasses:
  - backlog
---

# Mover ui/panel a ui/view sin barrel

> [!success] Hecho 2026-12-08
> Alinear el ItemView de tools con Obsidian (`view` / leaf / ribbon) y eliminar el barrel `panel.ts`, igual que P30 con settings. **Fuera de alcance:** carpeta vault `Paneles/`, área backlog «Panel», nota [[Panel y uso]] (alias histórico de producto).

## Contexto / Problema

> [!info] Situación
> `src/ui/panel.ts` + `ui/panel/` alojaban `ComposioView` (`ItemView`), abierto con `getRightLeaf` y el icono del **ribbon** (`addRibbonIcon`). «Panel» es genérico y choca con notas `Paneles/` (bloques `type: view` de workflows). El barrel hermano podía volver a engordar.

## Vocabulario Obsidian

| UI | Obsidian | Nosotros |
| --- | --- | --- |
| Icono puzzle | ribbon | `addRibbonIcon` |
| Barra lateral derecha | right split / side bar | `getRightLeaf` |
| Pestaña | WorkspaceLeaf | `getLeavesOfType` / `revealLeaf` |
| Contenido | ItemView / view | `ComposioView`, `VIEW_TYPE = composio-tools-view` |

## Propuesta

> [!tip] Qué haremos
> - `ui/panel.ts` + `ui/panel/` → `ui/view/tab.ts` + módulos; sin `index` barrel.
> - `styles/panel.css` → `styles/view.css`.
> - Mantener `ComposioView` y `VIEW_TYPE` (layout persistido).
> - CSS `.composio-view` sin renombrar (DOM estable).
> - i18n `panel.*` → `view.*`; comandos/ajustes hablan de «vista».

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] No existe `src/ui/panel.ts` ni carpeta `ui/panel/`
> - [x] Entry `./ui/view/tab`; sin barrel
> - [x] Claves i18n `view.*` (paridad es/en)
> - [x] [[Documentación/Desarrollo|Desarrollo]] actualizado
> - [x] Tests, lint, build en verde
> - [x] Vault `Paneles/` intacto

## Plan / Tareas

> [!abstract] Pasos
>
> - [x] Mover archivos e imports
> - [x] i18n + usos en código
> - [x] Docs / ficha / verificación

## Verificación

> [!success] Antes de cerrar
> - [x] Tests pasan
> - [x] Build OK
> - [x] Lint OK
> - [x] Docs actualizados

## Documentación / Enlaces

> [!note] Enlaces
> [[Partir settings.ts en carpeta ui-settings]] · [[Partir los monolitos base.ts y panel.ts e internacionalizar]] · [[Documentación/Desarrollo|Desarrollo]] · [[Panel y uso]] (producto; no migrar)

## Implementación

> [!example]- Detalle
>
> ### Resumen
> `ui/panel` → `ui/view/` con entry `tab.ts` (sin barrel). Estilos `view.css`. i18n `view.*`, `cmd.openView`, grupo «Vista y marcos». `VIEW_TYPE` y clases CSS `.composio-view` sin cambio.
>
> ### Archivos / commits
> - `src/ui/view/{tab,helpers,tools,detail,connections}.ts`
> - `src/ui/styles/view.css`, `src/styles.css`, `src/main.ts`
> - `src/i18n/{en,es}.ts`, usos en settings/view
> - `ComposioPluginVault/Documentación/Desarrollo.md` + esta ficha
>
> ### Decisiones
> - Misma forma que P30: carpeta + `tab.ts`, sin `index.ts`.
> - Comando id `open-view` (antes `open-panel`); hotkeys antiguas pueden requerir reasignación.
> - Seguimiento futuro: mismo patrón si el inspector crece.
>
> ### Pendiente
> Ninguno en alcance. Vault `Paneles/` y [[Panel y uso]] quedan como alias de producto.
>
> ### Versión
> Build local (sin release obligatorio en esta ficha).
