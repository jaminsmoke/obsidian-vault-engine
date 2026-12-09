---
estado: Hecho
prioridad: Media
area: Documentación
tipo: Deuda técnica
esfuerzo: M
orden: 645
creado: 2026-12-09
cerrado: 2026-12-09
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
> - [x] `git ls-files` no devuelve ningún archivo de `Desarrollo/Conexiones/`.
> - [x] Los archivos siguen en disco y el plugin los lee.
> - [x] CI, lint, tests y build en verde sin esa carpeta.
> - [x] `docs/` explica que el catálogo es local y cómo regenerarlo.
> - [x] Release notes lo mencionan.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Revisar qué lee CI de esa ruta y qué enlaces del vault apuntan allí.
> - [x] Sacar la carpeta del índice y actualizar `.gitignore`.
> - [x] Verificar el plugin con el catálogo local.
> - [x] Documentar y anotar en release notes.

## Verificación

> [!success] Antes de cerrar
> - [x] Tests pasan
> - [x] Build OK
> - [x] Probado en Obsidian con el catálogo local
> - [x] Docs / changelog actualizados
> - [x] Revisión de seguridad (ningún dato de cuenta en el repositorio)

> [!success] Comprobación en Obsidian
> `git ls-files` devolvió 0 archivos de `Desarrollo/Conexiones/` y las 1.797 fichas siguen en disco ignoradas. La suite completa pasó con la carpeta apartada (691 pruebas). La work page «Cobertura de herramientas» siguió leyendo el catálogo local y devolvió 9 resultados. `docs/README.md` explica que es datos locales y cómo recrearlo.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Política del catálogo de tools en el vault]], [[Extraer documentación pública fuera del vault]].
> - `docs/release-notes.md`, `.gitignore`, `scripts/`.

## Implementación

> [!example]- Implementación en 0.7.4
> La carpeta `Desarrollo/Conexiones/` quedó fuera del índice con `git rm --cached` y se añadió a `.gitignore`; los archivos siguen en disco. El test de catálogo de `client.test.ts` genera ahora su índice, sus Bases y su ficha sintética, así que la suite no depende del catálogo versionado. `docs/README.md` documenta que el catálogo es local, que no hay generador y que un clon nuevo puede recrearlo a mano.
