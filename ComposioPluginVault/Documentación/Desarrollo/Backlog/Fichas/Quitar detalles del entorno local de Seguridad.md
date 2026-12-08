---
estado: Por hacer
prioridad: Baja
area: Documentación
tipo: Seguridad
esfuerzo: S
orden: 170
creado: 2026-12-08
depende_de: []
propuesta: P14
origen: Revisión seguridad Composio 2026-12-08
cssclasses:
  - backlog
---

# Quitar detalles del entorno local de Seguridad

## Contexto / Problema

> [!info] Situación actual
> `ComposioPluginVault/Documentación/Seguridad.md` está en el repositorio público y describe el entorno local: puertos 27123/27124 de Local REST API, la CA en el almacén de confianza de Windows y la ruta `~/.config/opencode/opencode.json`.
>
> **Hoy en el repositorio**
> `ComposioPluginVault/Documentación/Seguridad.md:25-30` (sección «MCP y certificado») detalla los puertos `27123` y `27124` de Local REST API, su CA en el almacén de Windows y la ruta `~/.config/opencode/opencode.json`. El resto del archivo (secciones «API key», `data.json`, «Acciones de escritura» y «Rotación») sí sirve al usuario. El archivo se introdujo en el commit `9b1c349` y ya está en el historial público.

## Por qué importa

> [!warning] Impacto
> No hay secretos, pero publica detalles de la máquina del autor que no aportan a los usuarios del plugin. Es el punto S10 de la revisión.

## Propuesta

> [!tip] Qué haremos
> Dejar en `Seguridad.md` solo lo que sirve a los usuarios (cifrado de la clave, `data.json`, acciones de escritura, rotación) y mover los detalles del entorno a una nota privada o local ignorada por git.
>
> **Diseño propuesto**
> - Mover la sección «MCP y certificado» a una nota privada ignorada por git (por ejemplo `ComposioPluginVault/Privado/Entorno local.md`) y añadir su patrón a `.gitignore`, junto a los de `data.json` y `_datos/`.
> - Dejar en `Seguridad` solo lo genérico: la clave y la rotación.
> - Buscar con `git grep` en todo lo rastreado otros restos (`27124`, `opencode`).
>
> **Pregunta abierta:** los detalles ya están en el historial de git del repositorio público. ¿Aceptamos que queden ahí (no hay secretos, riesgo bajo) o reescribimos el historial con `git filter-repo`? Reescribir es destructivo y cambia todos los commits de un repositorio publicado. Propongo aceptarlo.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] `Seguridad.md` no menciona puertos, certificados ni rutas locales del autor.
> - [ ] La información movida sigue disponible en una nota privada.
> - [ ] `git grep -n -e 27124 -e opencode` no devuelve nada en los archivos rastreados.
> - [ ] `git check-ignore` confirma que la nota privada no se rastrea.

## Plan / Tareas

> [!abstract] Pasos
> <!-- Pasos de implementación, en orden. -->
>
> - [ ] Crear la nota privada con el contenido de `Seguridad.md:25-30` y añadir la ruta a `.gitignore`.
> - [ ] Quitar la sección de `Seguridad.md` y revisar los enlaces entrantes.
> - [ ] Ejecutar `git grep` y `git check-ignore` y anotar el resultado.
> - [ ] Resolver la pregunta del historial con Jorge.

## Verificación

> [!success] Antes de cerrar
> - [ ] Tests pasan
> - [ ] Build OK
> - [ ] Probado en Obsidian
> - [ ] Docs / changelog actualizados
> - [ ] Revisión de seguridad (si aplica)

## Documentación / Enlaces

> [!note] Enlaces
> - [[Seguridad]]
> - Git: [`git filter-repo`](https://github.com/newren/git-filter-repo) (solo si se decide reescribir)
> - Relacionada: [[Migrar el almacén de claves a SecretStorage de Obsidian]] (también cambia el texto de `Seguridad`).

## Implementación

> [!example]- Rellenar al terminar
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
>
> ### Resumen de lo implementado
>
> ### Archivos / commits / PR
>
> ### Decisiones y desviaciones
>
> ### Pendiente / seguimiento
>
> ### Fecha de cierre y versión
