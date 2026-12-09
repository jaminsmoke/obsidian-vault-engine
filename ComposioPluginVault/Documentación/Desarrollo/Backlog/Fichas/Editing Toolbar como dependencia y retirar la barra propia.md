---
estado: Hecho
prioridad: Alta
area: Panel
tipo: Mejora
esfuerzo: M
orden: 510
creado: 2026-12-09
cerrado: 2026-12-09
depende_de:
  - "[[Revisar plugins para la barra y otras integraciones]]"
  - "[[Barra de documento opcional y comandos por marco]]"
propuesta: P70
origen: Editing Toolbar pasa a dependencia; retirar la barra propia y dejar solo el menú Composio
cssclasses:
  - backlog
---

# Editing Toolbar como dependencia y retirar la barra propia

## Contexto / Problema

> [!info] Situación actual
> P69 dejó la barra propia opcional y comandos por marco. El usuario sigue viendo dos barras y Editing Toolbar no aparece en Integraciones.
>
> Ya tenemos una API interna probada para instalar y habilitar plugins (Dataview/Templater). Editing Toolbar cubre formato, listas, citas e inserción mejor que nuestra barra. Mantener las dos es código duplicado.

## Por qué importa

> [!warning] Impacto
> - Dos barras compiten y la nuestra es más básica.
> - La instalación asistida ya resuelve la dependencia; el usuario no debería instalar Editing Toolbar a mano.
> - Si una integración no aporta nada propio, debe desaparecer, no convivir como fallback.

## Propuesta

> [!tip] Qué haremos
> - Añadir **Editing Toolbar** (`PKM-er/obsidian-editing-toolbar`) a Integraciones como **dependencia**, con instalación automática tras el consentimiento.
> - Eliminar la barra propia: `document-bar.ts`, su CSS, el ajuste `documentBar`, los comandos de formato propios y sus claves i18n.
> - Mantener los comandos de inserción de Composio (`insert-frame`, `insert-frame-*`) y añadir un **submenú Composio** a Editing Toolbar:
>   - «Insertar marco Composio» genérico.
>   - «Insertar marco: valor / lista / tabla / formulario…».
> - Sincronizar el submenú al arrancar, al instalar y al cambiar el consentimiento; retirarlo al descargar el plugin.
> - Revisar el resto: Dataview y Templater son adaptadores, no duplican motores; no se tocan.

> [!warning] Riesgo
> Editing Toolbar es interno: su `settings.menuCommands` puede cambiar. La sincronización será defensiva y fallará en silencio (sin romper Composio) si el plugin no está o cambia de forma.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Editing Toolbar aparece en Integraciones como dependencia y se instala/habilita con el consentimiento.
> - [x] No queda ninguna barra `composio-document-bar` ni ajuste `documentBar`.
> - [x] El submenú Composio aparece en Editing Toolbar con el comando genérico y los 9 tipos.
> - [x] Si Editing Toolbar no está, Composio sigue funcionando por comandos y sin errores globales.
> - [x] Al deshabilitar Composio se retira el submenú.
> - [x] Dataview/Templater siguen igual.
> - [x] `bun test`, `bun run build` y `bun run lint` pasan.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Añadir Editing Toolbar a `RECOMMENDED_PLUGINS` con `required` y su i18n.
> - [x] Instalar/probar la dependencia en la bóveda.
> - [x] Crear `integrations/editing-toolbar.ts` para inyectar/retirar el submenú.
> - [x] Eliminar barra, CSS, ajuste, comandos de formato y tests.
> - [x] Conservar y renombrar el target de inserción.
> - [x] Verificar en Obsidian y publicar.

## Verificación

> [!success] Antes de cerrar
> - [x] `menuCommands` de Editing Toolbar contiene `SubmenuCommands-composio`.
> - [x] El submenú ejecuta `composio-tools:insert-frame-table`.
> - [x] Sin barra propia no hay regresiones al insertar.
> - [x] Build, lint y tests en verde.
> - [x] Release 0.5.56 publicada.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Backlog/Fichas/Barra de documento opcional y comandos por marco|P69]] — antecedente.
> - [[Documentación/Desarrollo/Backlog/Fichas/Revisar plugins para la barra y otras integraciones|P68]] — auditoría.
> - [[Documentación/Desarrollo/Backlog/Fichas/Integraciones opcionales con plugins de Obsidian|P52]] — consentimiento.
> - [[Documentación/Desarrollo/Backlog/Fichas/Instalación asistida de plugins recomendados|P54]] — instalador.

## Implementación

> [!example]- Cierre 2026-12-09 — 0.5.56
> **Dependencia.** `editing-toolbar` está en `RECOMMENDED_PLUGINS` con `required: true`; el consentimiento lo marca por defecto, lo instala con la API interna y lo etiqueta como **Dependencia**. La instalación se probó con `4.1.16`.
>
> **Barra propia eliminada.** Fuera `document-bar.ts`, `document-bar-target.ts`, su CSS, el ajuste `documentBar`, los comandos de formato propios y sus claves i18n. El target de inserción queda como `insert-target.ts`; los comandos `insert-frame*` se conservan.
>
> **Menú en Editing Toolbar.** `integrations/editing-toolbar.ts` inyecta `SubmenuCommands-composio` en `menuCommands`, `topCommands`, `followingCommands`, `fixedCommands` y `mobileCommands`. Contiene el comando genérico y los 9 tipos. Se sincroniza al arrancar, al dar consentimiento y al instalar; se retira al descargar el plugin o quitar el consentimiento.
>
> **Prueba real.**
> - Editing Toolbar 4.1.16 instalado y habilitado.
> - Submenú presente en las 5 configuraciones, con 10 hijos y `composio-tools:insert-frame-table`.
> - `[data-composio-document-bar]`: 0 barras propias.
> - 10 comandos `composio-tools:insert-frame*` disponibles.
> - Consentimiento a `false` + recarga: submenú retirado; a `true`: vuelve.
>
> **Verificación global.** 652 pass, 0 fail, 2 255 expectativas, 79 archivos. Build y lint en verde. `main.js` 493.8 kb.
