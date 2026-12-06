---
tags:
  - composio
  - github-tool
slug: "GITHUB_VALIDATE_CREDENTIAL"
nombre: "Validar credencial"
familia: "Usuarios y perfil"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - fields
  - value
  - button
  - actions
bloque_incompatible:
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Comprobar token"
---
# Validar credencial

Tool `GITHUB_VALIDATE_CREDENTIAL` · lectura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_VALIDATE_CREDENTIAL`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`
- **Recomendado**: `fields`
- **Datos verificados**: `valid: true` · `login: jaminsmoke` · mensaje «Credentials are valid for user jaminsmoke».

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Comprueba que el token de la conexión sigue siendo válido y a qué login pertenece.

```composio
type: value
tool: GITHUB_VALIDATE_CREDENTIAL
label: "Credencial válida"
path: "valid"
format: boolean
refresh: manual
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: fields
tool: GITHUB_VALIDATE_CREDENTIAL
label: "Detalle de la credencial"
refresh: manual
props:
- path: "login"
  label: "Usuario"
- path: "valid"
  label: "Válida"
  format: boolean
- path: "message"
  label: "Mensaje"
```
