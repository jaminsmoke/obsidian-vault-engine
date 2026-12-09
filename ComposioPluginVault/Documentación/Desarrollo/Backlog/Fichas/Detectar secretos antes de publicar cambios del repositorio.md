---
estado: Hecho
prioridad: Media
area: Seguridad
tipo: Seguridad
esfuerzo: S
orden: 585
creado: 2026-12-09
cerrado: 2026-12-09
depende_de:
  - "[[Migrar el almacén de claves a SecretStorage de Obsidian]]"
propuesta: P85
origen: Revisión técnica de la versión 0.6.2
cssclasses:
  - backlog
---

# Detectar secretos antes de publicar cambios del repositorio

## Contexto / Problema

> [!info] Situación actual
> `.gitignore` excluye datos locales de Obsidian y cachés conocidas. El hook y CI comprueban pruebas, lint y compilación, pero carecen de detección de secretos. En la revisión de `HEAD` no aparecieron formatos conocidos de tokens o claves privadas, ni `data.json` ni `_datos` versionados.

## Por qué importa

> [!warning] Impacto
> Un token pegado en una nota, fixture o fichero nuevo puede entrar fuera de las rutas ignoradas. La comprobación manual por patrones cubre solo un conjunto limitado de formatos.

## Propuesta

> [!tip] Qué haremos
> Añadir detección de secretos en CI para cambios propuestos, con salida redactada y cobertura de `src`, documentación, bóveda y ejemplos. Revisar si hay nombres de fichero local que merezcan un control explícito en el mismo paso.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Una credencial simulada en una nota o fixture de un cambio de prueba hace fallar la comprobación sin revelar su valor en logs.
> - [x] Los ejemplos legítimos tienen excepciones puntuales y documentadas. La comprobación cubre archivos nuevos y ejecuta en pull requests.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Elegir un detector con redacción y probarlo con datos sintéticos en CI.

## Verificación

> [!success] Antes de cerrar
> - [x] Pruebas y comprobaciones del cambio registradas.

## Documentación / Enlaces

> [!note] Enlaces
> - `.github/workflows/ci.yml`, `.githooks/pre-commit` y `.gitignore`.
> - [[Documentación/Seguridad|Seguridad de la bóveda]].

## Implementación

> [!example]- Implementación en 0.6.11
> CI y release comparten una detección Gitleaks fijada por SHA-256, con salida redactada y comprobación de datos locales versionados. El árbol revisado pasó el detector. Una nota y un fixture con tokens sintéticos fallaron con el valor redactado en ambos casos. 668 pruebas, build y lint en verde.
