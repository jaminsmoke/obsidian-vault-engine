---
tags:
  - composio
  - google-meet-tool
slug: "GOOGLEMEET_UPDATE_SPACE"
toolkit: "googlemeet"
nombre: "Update google meet space"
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
  - "Update google meet space"
---

# Update google meet space

Tool `GOOGLEMEET_UPDATE_SPACE` · escritura · Espacios.

Parte de [[Google Meet]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada con un espacio de prueba el 7 de diciembre de 2026. Cambia la configuración del espacio, por ejemplo `config.accessType`.

> [!note] Respuesta verificada
> {"config":{"accessType":"TRUSTED","artifactConfig":{"recordingConfig":{"autoRecordingGeneration":"OFF"},"smartNotesConfig":{"autoSmartNotesGeneration":"OFF"},"transcriptionConfig":{"autoTranscriptionG

## Formulario

```composio
type: form
tool: GOOGLEMEET_UPDATE_SPACE
label: "Update google meet space"
description: "Updates the configuration of an existing Google Meet space, including access, moderation and artifact settings, using a supplied or automatically derived update mask."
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
tool: GOOGLEMEET_UPDATE_SPACE
label: "Ejecutar"
args:
  name: "<space_name>"
  config: {"accessType":"TRUSTED"}
```
