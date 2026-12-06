---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_SUBSCRIPTIONS_FOR_THE_AUTHENTICATED_USER"
nombre: "List subscriptions for the authenticated user"
familia: "Notificaciones y social"
tipo: "lectura"
bloque_recomendado:
  - table
bloque_compatible:
  - value
  - list
  - table
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - chart
  - timeline
estado: "completado"
aliases:
  - "Suscripciones de Marketplace"
---

# Suscripciones de Marketplace

Tool `GITHUB_LIST_SUBSCRIPTIONS_FOR_THE_AUTHENTICATED_USER` · lectura · Notificaciones y social.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_SUBSCRIPTIONS_FOR_THE_AUTHENTICATED_USER`
- **Familia**: Notificaciones y social
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `table` con plan, cuenta y ciclo
- **Limitaciones**: Son suscripciones de GitHub Marketplace, no suscripciones a repositorios. La lista va en `purchases` y puede venir vacía.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

## Tabla

```composio
type: table
tool: GITHUB_LIST_SUBSCRIPTIONS_FOR_THE_AUTHENTICATED_USER
path: purchases
label: Suscripciones de Marketplace
limit: 10
empty: Sin suscripciones de Marketplace.
refresh: manual
columns:
  - label: Plan
    path: plan.name
  - label: Cuenta
    path: account.login
  - label: Ciclo
    path: billing_cycle
args:
  per_page: 10
```
