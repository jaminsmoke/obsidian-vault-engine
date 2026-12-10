---
tags:
  - composio
  - bloques
---

# Refresco y caché

Parte de [[Público/Documental/Documentación/Desarrollo/Marcos/Marcos|Bloques]].

> [!summary] No llamar a la API en cada render
> Los bloques guardan el resultado por `tool + args` y lo reutilizan durante un TTL.

## Modos

`refresh` solo afecta a `value`, `fields`, `list` y `table`; los bloques de interacción (`button`, `actions`, `form`) no lo usan.

- `refresh: open` — valor por defecto: refresca al abrir si el valor está caducado.
- `refresh: manual` — carga la primera vez y luego solo con el botón ↻.
- `refresh: interval:300` — refresca cada 300 segundos, mínimo 30.

## TTL

- `ttl: 60` — segundos de validez para ese bloque.
- Sin `ttl`, se usa el valor de Ajustes → **TTL de valores de bloque**.
- `ttl: 0` desactiva la caducidad; solo refresca manualmente o por intervalo.

```composio
type: value
tool: GITHUB_GET_THE_AUTHENTICATED_USER
path: login
label: Usuario
refresh: interval:300
ttl: 0
```

```composio
type: value
tool: GITHUB_GET_THE_AUTHENTICATED_USER
path: login
label: Usuario manual
refresh: manual
ttl: 60
```

## Caché

- Clave: `tool + JSON(args)`.
- Se guarda en memoria, no en disco; es la caché de valores de los bloques, separada de las cachés en disco del catálogo de tools.
- **Limpiar caché** en Ajustes borra valores y resultados.
- Un error no se cachea; el siguiente refresco lo reintenta.

## Límites

- Evita intervalos muy cortos: Composio tiene límites por minuto.
- Para paneles, `manual` o `ttl` de 60–300 s suele ser suficiente.

---
← [[Variables]] · [[Público/Documental/Documentación/Desarrollo/Marcos/Marcos|Bloques]] →
