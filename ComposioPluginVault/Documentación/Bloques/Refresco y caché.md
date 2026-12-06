---
tags:
  - composio
  - bloques
---

# Refresco y caché

Parte de [[Bloques]].

> [!summary] No llamar a la API en cada render
> Los bloques guardan el resultado por `tool + args` y lo reutilizan durante un TTL.

## Modos

- `refresh: open` — refresca al abrir si el valor está caducado.
- `refresh: manual` — carga la primera vez y luego solo con el botón ↻.
- `refresh: interval:300` — refresca cada 300 segundos, mínimo 30.

## TTL

- `ttl: 60` — segundos de validez para ese bloque.
- Sin `ttl`, se usa el valor de Ajustes → **TTL de valores de bloque**.
- `ttl: 0` desactiva la caducidad; solo refresca manualmente o por intervalo.

## Caché

- Clave: `tool + JSON(args)`.
- Se guarda en memoria, no en disco.
- **Limpiar caché** en Ajustes borra valores y resultados.
- Un error no se cachea; el siguiente refresco lo reintenta.

## Límites

- Evita intervalos muy cortos: Composio tiene límites por minuto.
- Para paneles, `manual` o `ttl` de 60–300 s suele ser suficiente.

---
← [[Variables]] · [[Bloques]] · [[Ejemplos]] →
