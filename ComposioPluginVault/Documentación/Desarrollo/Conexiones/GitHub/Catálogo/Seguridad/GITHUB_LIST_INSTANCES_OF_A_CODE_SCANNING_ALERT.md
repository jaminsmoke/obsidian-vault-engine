---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_INSTANCES_OF_A_CODE_SCANNING_ALERT"
nombre: "List instances of a code scanning alert"
familia: "Seguridad"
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
  - "Instancias de alerta"
---

# Instancias de una alerta de code scanning

Tool `GITHUB_LIST_INSTANCES_OF_A_CODE_SCANNING_ALERT` · lectura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_INSTANCES_OF_A_CODE_SCANNING_ALERT`
- **Familia**: Seguridad
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `table` con las columnas clave
- **Limitaciones**: Necesita un `alert_number` real; la alerta 1 de `PersonalComander` devuelve una instancia con archivo y línea.

> [!note] Respuesta verificada
> Necesita un alert_number real; la alerta 1 de PersonalComander devuelve una instancia con archivo y línea.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Ubicaciones de la alerta 1 de `jaminsmoke/PersonalComander`:

```composio
type: table
tool: GITHUB_LIST_INSTANCES_OF_A_CODE_SCANNING_ALERT
path: instances
label: Instancias
limit: 10
empty: Sin instancias.
refresh: manual
columns:
  - label: Archivo
    path: location.path
    format: line
  - label: Línea
    path: location.start_line
  - label: Mensaje
    path: message.text
    format: line
  - label: Referencia
    path: ref
args:
  owner: jaminsmoke
  repo: PersonalComander
  alert_number: 1
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_LIST_INSTANCES_OF_A_CODE_SCANNING_ALERT
label: Formulario compatible
description: Mismos argumentos que el ejemplo, con campos editables.
submit: Ejecutar
fields:
- key: owner
  label: Propietario
  default: "jaminsmoke"
  required: true
- key: repo
  label: Repositorio
  default: "PersonalComander"
  required: true
- key: alert_number
  label: Número de alerta
  default: 1
  required: true
  type: number
args:
  owner: jaminsmoke
  repo: PersonalComander
  alert_number: 1
```
