---
tags:
  - composio
  - bloques
---

# Gráficos

Parte de [[Público/Documental/Documentación/Desarrollo/Marcos/Marcos|Bloques]].

> [!summary] Un array numérico en barras o línea
> Para estrellas, tamaños, cuotas o cualquier serie de números que devuelva una tool de lectura.

```composio
type: chart
tool: GITHUB_LIST_REPOSITORIES_FOR_THE_AUTHENTICATED_USER
path: repositories
labelPath: full_name
valuePath: stargazers_count
label: Estrellas por repo
limit: 10
refresh: manual
```

## Campos

- `path`: ruta al array dentro de `result.data`; si la respuesta ya es un array, se puede omitir.
- `labelPath`: ruta de la etiqueta de cada punto (`full_name`). Alternativa: `item`, la plantilla de etiqueta.
- `valuePath`: ruta del número de cada punto (`stargazers_count`). Sin `valuePath`, cada elemento tiene que ser ya un número.
- `chartType`: `bar` (por defecto) o `line`.
- `decimals`: decimales del número que se muestra junto a cada barra.
- `limit`: máximo de puntos; por defecto 50, hasta 200.
- `empty`: texto si no hay puntos; por defecto «Sin resultados.».
- `args`: argumentos de la tool; las cadenas resuelven [[Variables]].

Los elementos sin número se ignoran. Comparte caché y refresco con [[Listas]] y [[Tablas]]; `refresh`, `ttl` e `id` funcionan igual. Con `id`, el valor guardado es el número de puntos. Solo admite tools de lectura.

## Línea

`chartType: line` pinta la serie como una línea SVG con la primera y la última etiqueta.

```composio
type: chart
chartType: line
tool: GITHUB_LIST_REPOSITORIES_FOR_THE_AUTHENTICATED_USER
path: repositories
labelPath: full_name
valuePath: stargazers_count
label: Estrellas por repo
limit: 10
refresh: manual
```

> [!tip] Cuándo usarlo
> Si necesitas las etiquetas y los enlaces de cada elemento, usa [[Listas]]; si necesitas varias columnas, [[Tablas]]. El gráfico es para ver la forma de los números de un vistazo.

---
← [[Tablas]] · [[Público/Documental/Documentación/Desarrollo/Marcos/Marcos|Bloques]] · [[Botones]] →
