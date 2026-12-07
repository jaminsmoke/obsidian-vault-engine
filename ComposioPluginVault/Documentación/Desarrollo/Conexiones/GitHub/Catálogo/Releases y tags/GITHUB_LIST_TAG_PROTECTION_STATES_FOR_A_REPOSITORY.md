---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_TAG_PROTECTION_STATES_FOR_A_REPOSITORY"
nombre: "List tag protection states for a repository"
familia: "Releases y tags"
tipo: "lectura"
estado: "parcial"
---

# List tag protection states for a repository

Tool `GITHUB_LIST_TAG_PROTECTION_STATES_FOR_A_REPOSITORY` · lectura · Releases y tags.

> [!warning] Endpoint retirado
> GitHub retiró este endpoint. La alternativa son los **repository rulesets** que apuntan a tags; la tool se deja documentada solo para no perder la referencia.

## Ficha

- **Bloques compatibles**: ninguno mientras el endpoint siga retirado
- **Recomendado**: usar las reglas de repositorio (`Ramas` / rulesets)
- **Limitaciones**: la llamada ya no devuelve estados de protección de tags. Comprobado en un repositorio público recién creado con el tag `v1.0.0`: `/tags/protection` sigue respondiendo 404, así que la ruta está retirada y no depende de que falten datos.
