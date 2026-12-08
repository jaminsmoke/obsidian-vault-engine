---
tags:
  - composio
  - google-calendar-tool
slug: "GOOGLECALENDAR_QUICK_ADD"
toolkit: "googlecalendar"
nombre: "Quick add event"
familia: "Eventos"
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
  - "Quick add event"
---

# Quick add event

Tool `GOOGLECALENDAR_QUICK_ADD` · escritura · Eventos.

Parte de [[Google Calendar]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra un calendario secundario y eventos de prueba el 7 de diciembre de 2026. Los eventos usan RFC 3339 para fechas y timeZone aparte.

> [!note] Respuesta verificada
> {"display_url":"https://www.google.com/calendar/event?eid=a2RpZTIxa3I1bWs4Nm1tNjFvN2lubW9namcgYjc0MzRkMzJiY2ZkMDJlZDVmZjdkYjhkMjNkNzE5ZGJjZTRhYTczMWFj

## Formulario

```composio
type: form
tool: GOOGLECALENDAR_QUICK_ADD
label: "Quick add event"
description: "Parses natural language text to quickly create a basic Google Calendar event with its title, date, and time, suitable for simple scheduling; does not support direct attendee addition or recurring e..."
submit: Ejecutar
result: notice
fields:
  - key: text
    label: "Text"
    type: textarea
    required: true
  - key: calendar_id
    label: "Calendar Id"
    type: text
    default: "primary"
  - key: send_updates
    label: "Send Updates"
    type: select
    options:
      - all
      - externalOnly
      - none
    default: "none"
```

## Ejemplo

```composio
type: button
tool: GOOGLECALENDAR_QUICK_ADD
label: "Ejecutar"
args:
  calendar_id: "<calendar_id>"
  text: "Cena el 10 de diciembre a las 20:00"
```
