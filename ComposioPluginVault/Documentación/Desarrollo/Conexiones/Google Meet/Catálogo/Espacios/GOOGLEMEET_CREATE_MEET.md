---
tags:
  - composio
  - google-meet-tool
slug: "GOOGLEMEET_CREATE_MEET"
toolkit: "googlemeet"
nombre: "Create google meet space"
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
  - "Create google meet space"
---

# Create google meet space

Tool `GOOGLEMEET_CREATE_MEET` · escritura · Espacios.

Parte de [[Google Meet]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada con un espacio de prueba el 7 de diciembre de 2026.

> [!note] Respuesta verificada
> {"config":{"accessType":"OPEN","artifactConfig":{"recordingConfig":{"autoRecordingGeneration":"OFF"},"smartNotesConfig":{"autoSmartNotesGeneration":"OFF"},"transcriptionConfig":{"autoTranscriptionGene

## Formulario

```composio
type: form
tool: GOOGLEMEET_CREATE_MEET
label: "Create google meet space"
description: "Creates a new Google Meet space with optional access controls, moderation, recording, or transcription settings, without attaching it to a calendar event."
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
tool: GOOGLEMEET_CREATE_MEET
label: "Ejecutar"
args:
  config: {"accessType":"OPEN"}
```
