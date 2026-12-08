---
tags:
  - composio
  - google-calendar-tool
slug: "GOOGLECALENDAR_GET_CURRENT_USER"
toolkit: "googlecalendar"
nombre: "Get current google calendar user"
familia: "Utilidades"
tipo: "lectura"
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
  - "Get current google calendar user"
---

# Get current google calendar user

Tool `GOOGLECALENDAR_GET_CURRENT_USER` · lectura · Utilidades.

Parte de [[Google Calendar]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra un calendario secundario y eventos de prueba el 7 de diciembre de 2026. Los eventos usan RFC 3339 para fechas y timeZone aparte.

> [!note] Respuesta verificada
> {"account_id":"usuario-02@example.com","display_name":"usuario-02@example.com","email":"usuario-02@example.com","primary_calendar_id":"usuario-02@example.com"

## Formulario

```composio
type: form
tool: GOOGLECALENDAR_GET_CURRENT_USER
label: "Get current google calendar user"
description: "Identifies the Google user connected to Calendar from the primary calendar resource."
submit: Ejecutar
result: notice
fields:
```

## Ejemplo

```composio
type: button
tool: GOOGLECALENDAR_GET_CURRENT_USER
label: "Ejecutar"
args:

```
