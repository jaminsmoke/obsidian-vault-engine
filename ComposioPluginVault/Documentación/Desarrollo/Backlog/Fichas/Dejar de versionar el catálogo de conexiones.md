---
estado: Por hacer
prioridad: Media
area: Documentación
tipo: Deuda técnica
esfuerzo: M
orden: 645
creado: 2026-12-09
depende_de:
  - "[[Política del catálogo de tools en el vault]]"
  - "[[Extraer documentación pública fuera del vault]]"
propuesta: P97
origen: Pendiente de P33 y P37
cssclasses:
  - backlog
---

# Dejar de versionar el catálogo de conexiones

## Contexto / Problema

> [!info] Situación actual
> `ComposioPluginVault/Documentación/Desarrollo/Conexiones/` tiene **1 797 archivos versionados**: fichas de tools, Bases, índices y ejemplos de respuesta de la cuenta. La decisión de sacarlo ya está escrita en las fichas P33 y P37, y sigue dentro del repositorio.
>
> Es documentación generada a partir del catálogo de Composio y de los datos de una cuenta concreta. Cambia con cada conexión y engorda cada diff.

## Por qué importa

> [!warning] Impacto
> Cada actualización de catálogo mete cientos de archivos en el historial. El repositorio mezcla documentación del plugin con datos de una cuenta, y eso complica revisar cambios reales de código.

## Propuesta

> [!tip] Qué haremos
> - Sacar la carpeta del índice con `git rm --cached` y añadirla a `.gitignore`.
> - Conservar los archivos en disco: el plugin y el vault los siguen leyendo igual.
> - Comprobar que CI, el hook de detección de secretos y el build no la necesitan.
> - Documentar cómo se regenera el catálogo y anotarlo en las notas de release.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] `git ls-files` no devuelve ningún archivo de `Desarrollo/Conexiones/`.
> - [ ] Los archivos siguen en disco y el plugin los lee.
> - [ ] CI, lint, tests y build en verde sin esa carpeta.
> - [ ] `docs/` explica que el catálogo es local y cómo regenerarlo.
> - [ ] Release notes lo mencionan.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Revisar qué lee CI de esa ruta y qué enlaces del vault apuntan allí.
> - [ ] Sacar la carpeta del índice y actualizar `.gitignore`.
> - [ ] Verificar el plugin con el catálogo local.
> - [ ] Documentar y anotar en release notes.

## Verificación

> [!success] Antes de cerrar
> - [ ] Tests pasan
> - [ ] Build OK
> - [ ] Probado en Obsidian con el catálogo local
> - [ ] Docs / changelog actualizados
> - [ ] Revisión de seguridad (ningún dato de cuenta en el repositorio)

## Documentación / Enlaces

> [!note] Enlaces
> - [[Política del catálogo de tools en el vault]], [[Extraer documentación pública fuera del vault]].
> - `docs/release-notes.md`, `.gitignore`, `scripts/`.

## Implementación

> [!example]- Rellenar al terminar
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
