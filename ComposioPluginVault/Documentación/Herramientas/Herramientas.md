---
tags:
  - composio
  - herramientas
---
# 🧰 Herramientas

> [!summary] Bloques generales y fichas por aplicación
> Los bloques generales sirven para cualquier tool. Las fichas por app añaden ejemplos concretos.

![[bloque.png|420]]

## Estado

Implementados en Obsidian: `value`, `fields`, `list`, `table`, `button`, `actions` y `form`, más la opción `insert` en botones. Todos con caché por `tool + args`, TTL, refresco manual/intervalo, variables y permiso de escritura.

Pendiente:

1. Revisar el refresco en Live Preview: solo se renderizan los bloques visibles al hacer scroll.
2. `result: notice` sigue pintando el resultado en línea.

## Generales

- [[Valores]] — un dato de un GET, con formato y refresco.
- [[Campos]] — varios datos de una llamada, en filas.
- [[Listas]] — arrays con plantilla por elemento.
- [[Tablas]] — arrays en columnas, con formatos y enlaces.
- [[Botones]] — una acción con argumentos, confirmación e inserción.
- [[Formularios]] — campos rellenables que alimentan una tool.
- [[Acciones]] — varios botones en una fila.
- [[Variables]] — título, contenido, selección, fecha, frontmatter.
- [[Refresco y caché]] — TTL, refresco al abrir y manual.
- [[Ejemplos]] — ejemplos generales.

## Aplicaciones

- [[GitHub]] — perfil, repositorios y acciones.

## Añadir una app

1. Crea `Documentación/Herramientas/<App>/<App>.md`.
2. Añade fichas con los bloques que uses.
3. Enlázala desde esta página.
