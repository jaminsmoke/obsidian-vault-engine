---
tags:
  - composio
  - herramientas
  - gmail
---

# Gmail

> [!summary] Correo, hilos, borradores, etiquetas y ajustes de la cuenta
> Cada ficha es un ejemplo completo con una tool real de Gmail. La implementación de los bloques vive en [[Bloques]].

## Catálogo

- [[Catálogo.base|Catálogo de tools]] — las 63 tools de Gmail, con tipo, familia y estado.
- **29 de lectura y 34 de escritura**, repartidas en 10 familias.

| Familia | Tools |
| --- | ---: |
| Adjuntos | 1 |
| Ajustes | 11 |
| Borradores | 6 |
| Contactos | 4 |
| Etiquetas | 7 |
| Filtros y reenvío | 10 |
| Hilos | 7 |
| Historial | 2 |
| Mensajes | 13 |
| Perfil | 2 |

### Estado

**28 de las 29 tools de lectura están verificadas** contra la cuenta conectada (`jaminsmoke@gmail.com`), con la respuesta real en cada ficha. La única en parcial es [[GMAIL_GET_FILTER]]: la cuenta no tiene filtros y Gmail devuelve 404 `notFound`.

Quedan las **34 de escritura en parcial**: no se han ejecutado para no tocar el buzón real. Se verificarán con las acciones de escritura activadas y un caso controlado.

El panel muestra las 28 verificadas en **Lectura** y deja en **No soportadas** las 34 de escritura y la de filtros, que es donde deben estar: documentadas pero sin verificar.

## Criterio de bloques

- `form` es el bloque de todas las fichas: funciona igual para lectura y escritura y no supone nada sobre la forma de la respuesta.
- `value`, `actions` y `button` son compatibles en todas; `list` y `table` solo en las que devuelven colecciones.
- Los bloques genéricos se probaron contra respuestas reales sin código por tool: `value` con `path: emailAddress`, `list` sobre `labels`, `table` con tres `columns` sobre `messages` y `fields` con `props` sobre `INBOX`. La colección se resuelve sola aunque la clave no sea `items` (`messages`, `labels`, `filter`, `connections`).
- `chart` y `timeline` quedan fuera: Gmail no devuelve series temporales que merezcan un gráfico.
