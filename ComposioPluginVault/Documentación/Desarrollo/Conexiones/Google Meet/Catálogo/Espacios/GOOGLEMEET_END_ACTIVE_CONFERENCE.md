---
tags:
  - composio
  - google-meet-tool
slug: "GOOGLEMEET_END_ACTIVE_CONFERENCE"
toolkit: "googlemeet"
nombre: "End active conference"
familia: "Espacios"
tipo: "escritura"
bloque_recomendado:
  - form
bloque_compatible:
  - value
  - actions
  - button
bloque_incompatible:
  - chart
  - timeline
estado: "completado"
verificado: true
aliases:
  - "End active conference"
---

# End active conference

Tool `GOOGLEMEET_END_ACTIVE_CONFERENCE` · escritura · Espacios.

Parte de [[Google Meet]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada con un espacio de prueba el 7 de diciembre de 2026. Sin conferencia activa responde igualmente `success: true` con un aviso.

> [!note] Respuesta verificada
> {"message":"No active conference to end. The space already has no active conference.","success":true}

## Formulario

```composio
type: form
tool: GOOGLEMEET_END_ACTIVE_CONFERENCE
label: "End active conference"
description: "Ends an active conference in a specified Google Meet space, immediately dropping active participants."
submit: Ejecutar
result: notice
fields:
  - key: argumentos
    label: "Argumentos JSON"
    type: textarea
```

## Ejemplo

```composio
type: button
tool: GOOGLEMEET_END_ACTIVE_CONFERENCE
label: "Ejecutar"
args:
  space_name: "<space_name>"
```
