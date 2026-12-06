---
tags:
  - composio
  - github-tool
slug: "GITHUB_BILLING_GET_AI_CREDIT_USAGE_REPORT_USER"
nombre: "Créditos de IA"
familia: "Usuarios y perfil"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - list
  - table
  - timeline
  - value
  - fields
  - button
  - actions
bloque_incompatible:
  - chart
estado: "completado"
aliases:
  - "Créditos de IA"
---
# Créditos de IA

Tool `GITHUB_BILLING_GET_AI_CREDIT_USAGE_REPORT_USER` · lectura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_BILLING_GET_AI_CREDIT_USAGE_REPORT_USER`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `list`, `table`, `timeline`, `value`, `fields`, `button`, `actions`
- **Recomendado**: `fields`
- **Datos verificados**: `usageItems: []` en el periodo por defecto; la respuesta incluye `timePeriod` y `user`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Consumo de créditos de IA del usuario, separado del de peticiones premium.

```composio
type: list
tool: GITHUB_BILLING_GET_AI_CREDIT_USAGE_REPORT_USER
label: "Créditos de IA"
path: "usageItems"
limit: 20
item: "{{model}} · {{quantity}}"
empty: "Sin consumo de créditos de IA en el periodo."
refresh: open
args:
  username: "jaminsmoke"
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: button
tool: GITHUB_BILLING_GET_AI_CREDIT_USAGE_REPORT_USER
label: "Actualizar créditos"
args:
  username: "jaminsmoke"
```
