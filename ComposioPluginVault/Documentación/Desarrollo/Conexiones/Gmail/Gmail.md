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

Todas las fichas están en **parcial**: la cuenta de Gmail no está conectada en Composio, así que ninguna respuesta se ha podido verificar. El bloque de cada ficha sale del esquema real de la tool, con los argumentos obligatorios y `user_id: me` cuando aplica.

Para completarlas:

1. Abre el panel, pestaña **Conexiones**.
2. Conecta **Gmail** con la cuenta de Google.
3. Ejecuta las tools de lectura; las que respondan pasan a completado con su respuesta verificada.

Mientras no haya cuenta conectada, el panel muestra las 63 en **No soportadas**, que es donde deben estar: documentadas pero sin verificar.

## Criterio de bloques

- `form` es el bloque de todas las fichas: funciona igual para lectura y escritura y no supone nada sobre la forma de la respuesta.
- `value`, `actions` y `button` son compatibles en todas; `list` y `table` solo en las que devuelven colecciones.
- `chart` y `timeline` quedan fuera: Gmail no devuelve series temporales que merezcan un gráfico.
