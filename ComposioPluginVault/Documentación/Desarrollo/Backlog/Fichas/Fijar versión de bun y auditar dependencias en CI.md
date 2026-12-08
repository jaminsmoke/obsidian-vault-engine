---
estado: Por hacer
prioridad: Baja
area: Desarrollo
tipo: Seguridad
esfuerzo: S
orden: 180
creado: 2026-12-08
depende_de: []
propuesta: P15
origen: Revisión seguridad Composio 2026-12-08
cssclasses:
  - backlog
---

# Fijar versión de bun y auditar dependencias en CI

## Contexto / Problema

> [!info] Situación actual
> El workflow de CI usa `bun-version: latest` y el hook de pre-commit ejecuta lint, tests y build. Es el punto S11 de la revisión: la superficie es pequeña porque no hay dependencias de runtime en el bundle, solo `obsidian`.
>
> **Hoy en el repositorio**
> - `ci.yml` usa `oven-sh/setup-bun@v2` con `bun-version: latest` (`.github/workflows/ci.yml:17-19`); `release.yml` lo repite (`.github/workflows/release.yml:25-27`). Las dos instalan con `bun install --frozen-lockfile`.
> - En local se usa bun 1.4.0 y `bun.lock` con `lockfileVersion` 3. `package.json` solo tiene `devDependencies` y un bloque `overrides`.
> - No existe `.github/dependabot.yml` ni ninguna comprobación de vulnerabilidades.

## Por qué importa

> [!warning] Impacto
> Con `latest`, una versión nueva de bun cambia el entorno de CI y de publicación sin que nadie lo decida, y una publicación podría construirse con otra versión que la probada. Sin auditoría ni actualizaciones automáticas, una dependencia de desarrollo vulnerable no avisa. El riesgo es pequeño (el paquete publicado no lleva dependencias de ejecución), pero el arreglo cuesta una hora.

## Propuesta

> [!tip] Qué haremos
> - Fijar la versión de bun en CI.
> - Añadir una comprobación de vulnerabilidades de dependencias (por ejemplo `bun audit`) y Dependabot o Renovate.
>
> **Diseño propuesto**
> - Fijar `bun-version: 1.4.0` en `ci.yml` y `release.yml`, y subirla a propósito cuando haga falta.
> - Un paso `bun audit --audit-level=high` en CI. `bun audit` lee `bun.lock`, consulta el registro de avisos de npm y sale con código 1 si hay avisos.
> - `.github/dependabot.yml` con los ecosistemas `bun` y `github-actions` en frecuencia semanal. Hay que comprobar que Dependabot lee `bun.lock` con `lockfileVersion` 3 (hubo incidencias con bun 1.4 en `dependabot-core` #16026).
>
> **Pregunta abierta:** ¿se fijan también las acciones (`actions/checkout`, `oven-sh/setup-bun`) por hash de commit en lugar de por etiqueta? Es más seguro, pero obliga a actualizar los hashes (Dependabot puede hacerlo).

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] CI usa una versión de bun fija.
> - [ ] CI falla o avisa ante vulnerabilidades conocidas en las dependencias.
> - [ ] `release.yml` y `ci.yml` usan la misma versión de bun.
> - [ ] `bun audit` falla en CI con un aviso de gravedad alta (probado con una dependencia de prueba o un `--audit-level` forzado).
> - [ ] Dependabot abre al menos una PR de prueba o se documenta por qué no puede leer el lockfile.

## Plan / Tareas

> [!abstract] Pasos
> <!-- Pasos de implementación, en orden. -->
>
> - [ ] Fijar `bun-version` en `ci.yml:17-19` y `release.yml:25-27`.
> - [ ] Añadir el paso de auditoría a `ci.yml` y decidir si falla o solo avisa.
> - [ ] Crear `.github/dependabot.yml` con `bun` y `github-actions`.
> - [ ] Comprobar que Dependabot procesa el lockfile versión 3; si no, anotarlo y dejar la auditoría como única protección.
> - [ ] Decidir con Jorge si se fijan las acciones por hash.
> - [ ] Anotar en `Desarrollo` cómo subir la versión de bun.

## Verificación

> [!success] Antes de cerrar
> - [ ] Tests pasan
> - [ ] Build OK
> - [ ] Probado en Obsidian
> - [ ] Docs / changelog actualizados
> - [ ] Revisión de seguridad (si aplica)

## Documentación / Enlaces

> [!note] Enlaces
> - Bun: [`bun audit`](https://bun.com/docs/pm/cli/audit) y [`oven-sh/setup-bun`](https://github.com/oven-sh/setup-bun)
> - GitHub: [opciones de `dependabot.yml`](https://docs.github.com/en/code-security/dependabot/dependabot-version-updates/configuration-options-for-the-dependabot.yml-file) y [ecosistemas admitidos](https://docs.github.com/en/code-security/dependabot/ecosystems-supported-by-dependabot/supported-ecosystems-and-repositories)
> - [[Desarrollo]]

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
