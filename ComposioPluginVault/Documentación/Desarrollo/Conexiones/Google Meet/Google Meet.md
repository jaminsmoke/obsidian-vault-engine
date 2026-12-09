---
tags:
  - composio
  - herramientas
  - googlemeet
---

# Google Meet

> [!summary] Espacios, miembros y artefactos de las reuniones
> Cada ficha es un ejemplo con una tool real de Google Meet. La implementación de los bloques vive en [[Documentación/Desarrollo/Marcos/Marcos|Bloques]].

## Catálogo

- [[Documentación/Desarrollo/Conexiones/Google Meet/Catálogo.base|Catálogo de tools]] — las 25 tools de Google Meet, con tipo, familia y estado.
- **18 de lectura y 7 de escritura**, repartidas en 6 familias.

| Familia | Tools |
| --- | ---: |
| Conferencias | 6 |
| Miembros | 6 |
| Espacios | 4 |
| Transcripciones | 4 |
| Grabaciones | 3 |
| Notas inteligentes | 2 |

### Estado

**6 de las 25 están verificadas** con un espacio propio el 7 de diciembre de 2026: crear, leer, actualizar, listar miembros y cerrar la conferencia activa. `GET_MEET` necesita el id sin el prefijo `spaces/`.

Quedan **19 en parcial** por límites de la cuenta:

| Tool | Motivo |
| --- | --- |
| `GOOGLEMEET_BATCH_UPDATE_MEMBERS` | La cuenta es personal y Meet no permite añadir miembros sin Workspace (403). |
| `GOOGLEMEET_CREATE_MEMBER` | La cuenta es personal y Meet no permite añadir miembros sin Workspace (403). |
| `GOOGLEMEET_DELETE_MEMBER` | La cuenta es personal y Meet no permite añadir miembros sin Workspace (403). |
| `GOOGLEMEET_GET_CONFERENCE_RECORD_BY_NAME` | No hay ninguna conferencia grabada en la cuenta; Google solo crea participantes, grabaciones, notas y transcripciones cuando se celebra una reunión. |
| `GOOGLEMEET_GET_MEMBER` | La cuenta es personal y Meet no permite añadir miembros sin Workspace (403). |
| `GOOGLEMEET_GET_PARTICIPANT` | No hay ninguna conferencia grabada en la cuenta; Google solo crea participantes, grabaciones, notas y transcripciones cuando se celebra una reunión. |
| `GOOGLEMEET_GET_PARTICIPANT_SESSION` | No hay ninguna conferencia grabada en la cuenta; Google solo crea participantes, grabaciones, notas y transcripciones cuando se celebra una reunión. |
| `GOOGLEMEET_GET_RECORDING` | No hay ninguna conferencia grabada en la cuenta; Google solo crea participantes, grabaciones, notas y transcripciones cuando se celebra una reunión. |
| `GOOGLEMEET_GET_RECORDINGS_BY_CONFERENCE_RECORD_ID` | No hay ninguna conferencia grabada en la cuenta; Google solo crea participantes, grabaciones, notas y transcripciones cuando se celebra una reunión. |
| `GOOGLEMEET_GET_SMART_NOTE` | No hay ninguna conferencia grabada en la cuenta; Google solo crea participantes, grabaciones, notas y transcripciones cuando se celebra una reunión. |
| `GOOGLEMEET_GET_TRANSCRIPT` | No hay ninguna conferencia grabada en la cuenta; Google solo crea participantes, grabaciones, notas y transcripciones cuando se celebra una reunión. |
| `GOOGLEMEET_GET_TRANSCRIPTS_BY_CONFERENCE_RECORD_ID` | No hay ninguna conferencia grabada en la cuenta; Google solo crea participantes, grabaciones, notas y transcripciones cuando se celebra una reunión. |
| `GOOGLEMEET_GET_TRANSCRIPT_ENTRY` | No hay ninguna conferencia grabada en la cuenta; Google solo crea participantes, grabaciones, notas y transcripciones cuando se celebra una reunión. |
| `GOOGLEMEET_LIST_PARTICIPANTS` | No hay ninguna conferencia grabada en la cuenta; Google solo crea participantes, grabaciones, notas y transcripciones cuando se celebra una reunión. |
| `GOOGLEMEET_LIST_PARTICIPANT_SESSIONS` | No hay ninguna conferencia grabada en la cuenta; Google solo crea participantes, grabaciones, notas y transcripciones cuando se celebra una reunión. |
| `GOOGLEMEET_LIST_RECORDINGS` | No hay ninguna conferencia grabada en la cuenta; Google solo crea participantes, grabaciones, notas y transcripciones cuando se celebra una reunión. |
| `GOOGLEMEET_LIST_SMART_NOTES` | No hay ninguna conferencia grabada en la cuenta; Google solo crea participantes, grabaciones, notas y transcripciones cuando se celebra una reunión. |
| `GOOGLEMEET_LIST_TRANSCRIPT_ENTRIES` | No hay ninguna conferencia grabada en la cuenta; Google solo crea participantes, grabaciones, notas y transcripciones cuando se celebra una reunión. |
| `GOOGLEMEET_UPDATE_MEMBER` | La cuenta es personal y Meet no permite añadir miembros sin Workspace (403). |

## Criterio de bloques

- `form` es el bloque de todas las fichas; `table` se ofrece en las que devuelven colecciones.
- `chart` y `timeline` quedan fuera: Meet devuelve espacios y artefactos de reunión.
