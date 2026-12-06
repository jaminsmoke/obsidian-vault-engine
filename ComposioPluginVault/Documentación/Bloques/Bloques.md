---
tags:
  - composio
  - bloques
---
# 🧱 Bloques

> [!summary] Lo que se escribe dentro de una nota
> Cada bloque es un tipo del procesador `composio`. Todos comparten caché por `tool + args`, TTL, refresco, variables y permiso de escritura.

## Estado

Implementados: `value`, `fields`, `list`, `table`, `button`, `actions` y `form`, más la opción `insert` en botones.

Pendiente:

1. Revisar el refresco en Live Preview: solo se renderizan los bloques visibles al hacer scroll.
2. `result: notice` sigue pintando el resultado en línea.

## Tipos

- [[Valores]] — un dato de un GET, con formato y refresco.
- [[Campos]] — varios datos de una llamada, en filas.
- [[Listas]] — arrays con plantilla por elemento.
- [[Tablas]] — arrays en columnas, con formatos y enlaces.
- [[Botones]] — una acción con argumentos, confirmación e inserción.
- [[Formularios]] — campos rellenables que alimentan una tool.
- [[Acciones]] — varios botones en una fila.

## Comportamiento común

- [[Variables]] — título, contenido, selección, fecha, frontmatter.
- [[Refresco y caché]] — TTL, refresco al abrir y manual.

## Ejemplos

- [[Ejemplos]] — recetario general con bloques reales.

## Presentación

- `plain: true` quita la tarjeta, la cabecera y el estado; deja solo el contenido.
- Para meter un dato dentro de una frase, usa la variante inline `composio:` en código. Se explican ambas en [[Valores]].

## Revisión

- [[Revisión de bloques]] — qué ejemplos y opciones faltan, y tipos candidatos.

## Añadir un tipo

Los tipos se implementan en `src/blocks/renderer.ts` y se documentan en esta carpeta. Para una tool concreta, la ficha va en [[Herramientas]].
