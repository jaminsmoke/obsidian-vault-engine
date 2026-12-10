---
tags:
  - composio
  - bloques
---

# En línea con el texto (`composio:`)

Parte de [[Público/Documental/Documentación/Desarrollo/Marcos/Marcos|Bloques]] · [[Valores]].

> [!summary] Un dato dentro de una frase
> Usa código inline con el prefijo `composio:` cuando un valor tiene que vivir en la misma línea que el texto, en vez de en un bloque cercado.

```markdown
Conectado como `composio: tool=GITHUB_GET_THE_AUTHENTICATED_USER path=avatar_url format=image width=20 height=20` JaminSmoke.
```

## Qué admite

Admite `tool`, `path`, `format`, `width`, `height`, `prefix`, `suffix`, `decimals` y argumentos con `args.*`. Es para lecturas simples: no acepta `refresh` ni `ttl`; usa la caché general del plugin, con clave según la tool y sus argumentos. Para refresco por intervalo o bloques complejos, usa el bloque normal.

> [!note] Live Preview y vista de lectura
> La variante `composio:` se pinta en ambas vistas. Mientras el cursor está dentro del código, se muestra el texto para poder editarlo; al salir, vuelve el valor.

## Argumentos con `args.*`

Cada argumento es un token `args.clave=valor`. Los valores van sin espacios; `true`/`false` se envían como booleanos y los números como números. Son literales: no resuelven [[Variables]].

```markdown
Este repo tiene `composio: tool=GITHUB_GET_A_REPOSITORY args.owner=jaminsmoke args.repo=Freemings path=stargazers_count format=number decimals=0` estrellas.
```

```markdown
Último push: `composio: tool=GITHUB_GET_A_REPOSITORY args.owner=jaminsmoke args.repo=Freemings path=pushed_at format=date`
```

---
← [[Valores]] · [[Público/Documental/Documentación/Desarrollo/Marcos/Marcos|Bloques]] · [[Campos]] →
