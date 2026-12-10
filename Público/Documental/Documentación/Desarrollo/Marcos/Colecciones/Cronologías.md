---
tags:
  - composio
  - bloques
---

# Cronologías

Parte de [[Público/Documental/Documentación/Desarrollo/Marcos/Marcos|Bloques]].

> [!summary] Actividad ordenada con fechas
> Como `list`, pero con una línea de tiempo: en el detalle de cada elemento se ve su fecha relativa («hace 2 días», «ayer») junto al subtítulo.

```composio
type: timeline
tool: GITHUB_LIST_COMMITS
path: commits
label: Últimos commits
item: "{{commit.message}}"
format: line
subtitle: "{{author.login}} · {{sha}}"
datePath: commit.author.date
link: "{{html_url}}"
limit: 10
empty: Sin commits.
refresh: manual
args:
  owner: jaminsmoke
  repo: Freemings
  per_page: 10
```

## Campos

- `path`: ruta al array dentro de `result.data`; si la respuesta ya es un array, se puede omitir.
- `item`: plantilla del título de cada elemento; sin `item` se usa el valor tal cual.
- `format`: `line` corta en la primera línea (útil para mensajes de commit); `short` recorta a 7 caracteres.
- `datePath`: ruta de la fecha dentro de cada elemento. Se pinta en relativo, junto al `subtitle` (`anteayer · jaminsmoke`); si falta o no es una fecha válida, no se muestra.
- `subtitle`: plantilla de la segunda línea, opcional.
- `link`: plantilla de la URL de cada elemento.
- `limit`: máximo de elementos; por defecto 50, hasta 200.
- `empty`: texto si la lista viene vacía; por defecto «Sin resultados.».
- `args`: argumentos de la tool; las cadenas resuelven [[Variables]].

Comparte `path`, `limit`, `empty`, `refresh`, `ttl`, `id` y `args` con [[Listas]], [[Tablas]] y [[Gráficos]]. Con `id`, guarda el número de elementos.

## Orden

El bloque no reordena: pinta la lista en el orden en que la devuelve la tool. Si necesitas lo más reciente primero, pide a la tool que ordene o usa una tool que ya venga ordenada (como `GITHUB_LIST_COMMITS`).

> [!tip] Cuándo usarlo
> Para commits, releases, issues recientes o cualquier actividad con fecha. Si la fecha no aporta, [[Listas]] es más compacta.

---
← [[Gráficos]] · [[Público/Documental/Documentación/Desarrollo/Marcos/Marcos|Bloques]] · [[Botones]] →
