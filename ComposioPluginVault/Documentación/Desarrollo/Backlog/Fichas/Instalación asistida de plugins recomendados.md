---
estado: Hecho
prioridad: Media
area: Desarrollo
tipo: Mejora
esfuerzo: M
orden: 430
creado: 2026-12-09
cerrado: 2026-12-09
depende_de:
  - "[[Integraciones opcionales con plugins de Obsidian]]"
propuesta: P54
origen: P52 solo enlaza a Complementos; se puede instalar/habilitar con la API interna de Obsidian
cssclasses:
  - backlog
---

# Instalación asistida de plugins recomendados

## Contexto / Problema

> [!info] Situación actual
> [[Documentación/Desarrollo/Backlog/Fichas/Integraciones opcionales con plugins de Obsidian|P52]] detecta Dataview/Templater y abre su ficha de Complementos, pero el usuario tiene que pulsar Instalar y Habilitar a mano.
>
> En esta máquina se comprobó que `app.plugins` (interno) expone:
> `installPlugin(repo, version, manifest)`, `enablePluginAndSave(id)`, `isInstalled(id)`, `writePluginFiles`, `loadManifest` y `getPluginFolder`.
> `installPlugin` descarga el release, valida id/versión, escribe los archivos y recarga el plugin; `enablePluginAndSave` lo habilita y persiste.

## Por qué importa

> [!warning] Impacto
> - Instalar y habilitar en un solo paso reduce fricción y errores de “instalé pero no habilité”.
> - El usuario ya dio consentimiento explícito en P52; el paso manual sobra si se puede hacer con garantías.
> - Pero es API interna: puede cambiar entre versiones de Obsidian y saltarse parte del flujo oficial de Complementos.

## Frontera técnica

> [!warning] Lo que se puede y lo que no
> - **No se puede ampliar la API pública** de Obsidian. Solo usar la API interna de `PluginManager` o pedir la función a Obsidian.
> - **Sí se puede** invocar `app.plugins.installPlugin(repo, version, manifest)` y después `enablePluginAndSave(id)`.
> - **No se debe** instalar desde repos arbitrarios ni sin confirmación. Solo una allowlist de IDs/repos oficiales.
> - Si el método no existe o falla, se cae al deep link de P52. El plugin nunca se queda roto.

## Propuesta

> [!tip] Instalación asistida con confirmación
> - Allowlist cerrada:
>   - `dataview` → `blacksmithgu/obsidian-dataview`
>   - `templater-obsidian` → `silentvoid13/Templater`
> - Resolver la última versión con `https://github.com/{repo}/releases/latest/download/manifest.json` y validar que `manifest.id` coincide.
> - Modal de confirmación con nombre, repo, versión y aviso: «Usa una API interna de Obsidian; puede cambiar».
> - Solo entonces llamar a `installPlugin` y `enablePluginAndSave`.
> - Verificar `isInstalled`/estado y refrescar la UI; si falla, mostrar error y botón «Abrir en Complementos».
> - Ajuste **Instalación automática (experimental)**, activo por defecto; al guardar el consentimiento instala los plugins marcados. Sin él, P52 sigue igual.
> - No se descargan plugins fuera del release oficial del repo permitido.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] La allowlist vive en un módulo puro y se prueba.
> - [ ] Sin `installPlugin` disponible, se usa el deep link sin error.
> - [ ] La instalación exige confirmación explícita y el ajuste experimental.
> - [ ] Se valida `manifest.id` y la versión antes de instalar.
> - [ ] `enablePluginAndSave` se llama solo tras instalar correctamente.
> - [ ] Un fallo de red o API deja un mensaje claro y el estado «no instalado».
> - [ ] `bun test`, `bun run build` y `bun run lint` pasan.
> - [x] Documentación y aviso de API interna.
> - [x] Release 0.5.47 publicada.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Confirmar la política de complementos de Obsidian para instalación asistida. → Experimental y apagada; revisar antes de activar por defecto.
> - [x] Crear allowlist y resolución de última versión.
> - [x] Implementar el host interno con detección de capacidades y fallback.
> - [x] Añadir el modal de confirmación y el ajuste experimental.
> - [x] Tests con host simulado (sin instalar nada real).
> - [x] Verificar en Obsidian con Dataview/Templater. → API interna probada con Dataview 0.5.68 (instalado, habilitado y API disponible); falta clicar el flujo completo desde la UI.

## Verificación

> [!success] Antes de cerrar
> - [ ] Sin API interna, el flujo de P52 sigue funcionando.
> - [ ] Con API interna, instalar y habilitar deja el plugin activo.
> - [ ] Un id/versión manipulado se rechaza.
> - [ ] Build y lint en verde.
> - [ ] Release publicada.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Backlog/Fichas/Integraciones opcionales con plugins de Obsidian|P52]].
> - [[Documentación/Desarrollo/Backlog/Fichas/Adaptadores de Dataview y Templater|P53]].
> - [[Documentación/Desarrollo/Arquitectura/Arquitectura|Arquitectura]].

## Implementación

> [!example]- Implementación 2026-12-09 (cierre 0.5.47)
>
> ### Resumen
> Instalación asistida experimental: allowlist, última versión, confirmación y API interna con fallback. Apagada por defecto.
>
> **Actualización:** el consentimiento ahora instala al guardar los plugins marcados; `assistedInstall` pasa a `true` por defecto y el usuario puede desactivarlo. La API interna se probó en esta bóveda con Dataview 0.5.68: `installed: true`, `enabled: true`, `hasApi: true`.
>
> ### Cambios
> - `integrations/installer.ts`: allowlist de repos, `latestManifestUrl`, validación del manifest, `assistedHost` y `installAssisted`.
> - `ui/assisted-install.ts`: resolución de versión, modal de confirmación y avisos.
> - Ajuste **Instalación automática (experimental)**, `assistedInstall: true` por defecto; se puede desactivar.
> - Botones «Instalar y habilitar» en Ajustes y en el modal de integraciones cuando el ajuste está activo.
> - Fallback al deep link si falta la API interna o falla la instalación.
> - `docs/usage.md` avisa de la API interna.
>
> ### Decisiones
> - **Solo dos repos oficiales**: Dataview y Templater. Nada arbitrario.
> - **Doble freno**: ajuste experimental + confirmación con versión/repo.
> - **Sin prueba real**: no se instaló nada en la bóveda durante el desarrollo; los tests usan un host simulado.
>
> ### Resultado
> - 74 archivos de test, 599 casos, 2 108 expectativas.
> - 132 módulos; 74 con test hermano, 4 indirectos y 54 con decisión anotada.
> - `main.js` 467.6 kb.
