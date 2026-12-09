---
estado: En curso
prioridad: Media
area: Desarrollo
tipo: Mejora
esfuerzo: M
orden: 430
creado: 2026-12-09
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
> - Ajuste **Instalación asistida (experimental)**, apagado por defecto. Sin él, P52 sigue igual.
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
> - [ ] Documentación y aviso de API interna.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Confirmar la política de complementos de Obsidian para instalación asistida.
> - [ ] Crear allowlist y resolución de última versión.
> - [ ] Implementar el host interno con detección de capacidades y fallback.
> - [ ] Añadir el modal de confirmación y el ajuste experimental.
> - [ ] Tests con host simulado (sin instalar nada real).
> - [ ] Verificar en Obsidian con Dataview/Templater.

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

> [!example]- Implementación
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
