---
tags:
  - composio
  - google-calendar-tool
slug: "GOOGLECALENDAR_SETTINGS_GET"
toolkit: "googlecalendar"
nombre: "Get calendar setting"
familia: "Ajustes"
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
  - "Get calendar setting"
---

# Get calendar setting

Tool `GOOGLECALENDAR_SETTINGS_GET` · lectura · Ajustes.

Parte de [[Google Calendar]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra un calendario secundario y eventos de prueba el 7 de diciembre de 2026. Los eventos usan RFC 3339 para fechas y timeZone aparte.

> [!note] Respuesta verificada
> {"etag":"\"1646047790451000\"","id":"timezone","kind":"calendar#setting","value":"UTC"}

## Formulario

```composio
type: form
tool: GOOGLECALENDAR_SETTINGS_GET
label: "Get calendar setting"
description: "Tool to return a single user setting for the authenticated user."
submit: Ejecutar
result: notice
fields:
  - key: setting
    label: "Setting"
    type: text
    required: true
```

## Ejemplo

```composio
type: button
tool: GOOGLECALENDAR_SETTINGS_GET
label: "Ejecutar"
args:
  setting: "timezone"
```
