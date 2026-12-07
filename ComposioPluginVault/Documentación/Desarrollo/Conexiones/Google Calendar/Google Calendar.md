---
tags:
  - composio
  - herramientas
  - googlecalendar
---

# Google Calendar

> [!summary] Eventos, calendarios, disponibilidad, ACL, ajustes y recursos
> Cada ficha es un ejemplo con una tool real de Google Calendar. La implementación de los bloques vive en [[Bloques]].

## Catálogo

- [[Catálogo.base|Catálogo de tools]] — las 50 tools de Google Calendar, con tipo, familia y estado.
- **22 de lectura y 28 de escritura**, repartidas en 9 familias.

| Familia | Tools |
| --- | ---: |
| Eventos | 16 |
| Calendarios | 8 |
| ACL | 7 |
| Lista de calendarios | 7 |
| Ajustes | 4 |
| Utilidades | 3 |
| Disponibilidad | 2 |
| Recursos | 2 |
| Canales | 1 |

### Estado

Las 50 fichas están **creadas y en parcial**: salen del esquema y de la conexión activa, pero todavía no se han ejecutado. Se verificarán con un calendario secundario y eventos de prueba que se borrarán al terminar.

### Familias

### Eventos

- [[GOOGLECALENDAR_BATCH_EVENTS]]
- [[GOOGLECALENDAR_CREATE_EVENT]]
- [[GOOGLECALENDAR_DELETE_EVENT]]
- [[GOOGLECALENDAR_EVENTS_GET]]
- [[GOOGLECALENDAR_EVENTS_IMPORT]]
- [[GOOGLECALENDAR_EVENTS_INSTANCES]]
- [[GOOGLECALENDAR_EVENTS_LIST]]
- [[GOOGLECALENDAR_EVENTS_LIST_ALL_CALENDARS]]
- [[GOOGLECALENDAR_EVENTS_MOVE]]
- [[GOOGLECALENDAR_EVENTS_WATCH]]
- [[GOOGLECALENDAR_FIND_EVENT]]
- [[GOOGLECALENDAR_PATCH_EVENT]]
- [[GOOGLECALENDAR_QUICK_ADD]]
- [[GOOGLECALENDAR_REMOVE_ATTENDEE]]
- [[GOOGLECALENDAR_SYNC_EVENTS]]
- [[GOOGLECALENDAR_UPDATE_EVENT]]

### Calendarios

- [[GOOGLECALENDAR_CALENDARS_DELETE]]
- [[GOOGLECALENDAR_CALENDARS_UPDATE]]
- [[GOOGLECALENDAR_CLEAR_CALENDAR]]
- [[GOOGLECALENDAR_CREATE_CALENDAR]]
- [[GOOGLECALENDAR_DUPLICATE_CALENDAR]]
- [[GOOGLECALENDAR_GET_CALENDAR]]
- [[GOOGLECALENDAR_GET_CALENDAR_PROFILE]]
- [[GOOGLECALENDAR_PATCH_CALENDAR]]

### ACL

- [[GOOGLECALENDAR_ACL_DELETE]]
- [[GOOGLECALENDAR_ACL_GET]]
- [[GOOGLECALENDAR_ACL_INSERT]]
- [[GOOGLECALENDAR_ACL_LIST]]
- [[GOOGLECALENDAR_ACL_PATCH]]
- [[GOOGLECALENDAR_ACL_UPDATE]]
- [[GOOGLECALENDAR_ACL_WATCH]]

### Lista de calendarios

- [[GOOGLECALENDAR_CALENDAR_LIST_DELETE]]
- [[GOOGLECALENDAR_CALENDAR_LIST_GET]]
- [[GOOGLECALENDAR_CALENDAR_LIST_INSERT]]
- [[GOOGLECALENDAR_CALENDAR_LIST_PATCH]]
- [[GOOGLECALENDAR_CALENDAR_LIST_UPDATE]]
- [[GOOGLECALENDAR_CALENDAR_LIST_WATCH]]
- [[GOOGLECALENDAR_LIST_CALENDARS]]

### Ajustes

- [[GOOGLECALENDAR_LIST_SETTINGS]]
- [[GOOGLECALENDAR_SETTINGS_GET]]
- [[GOOGLECALENDAR_SETTINGS_LIST]]
- [[GOOGLECALENDAR_SETTINGS_WATCH]]

### Utilidades

- [[GOOGLECALENDAR_COLORS_GET]]
- [[GOOGLECALENDAR_GET_CURRENT_DATE_TIME]]
- [[GOOGLECALENDAR_GET_CURRENT_USER]]

### Disponibilidad

- [[GOOGLECALENDAR_FIND_FREE_SLOTS]]
- [[GOOGLECALENDAR_FREE_BUSY_QUERY]]

### Recursos

- [[GOOGLECALENDAR_LIST_BUILDINGS]]
- [[GOOGLECALENDAR_LIST_CALENDAR_RESOURCES]]

### Canales

- [[GOOGLECALENDAR_CHANNELS_STOP]]

## Criterio de bloques

- `form` es el bloque de todas las fichas; las fechas van en RFC 3339 y los objetos de evento se pasan por `actions`.
- `value`, `actions` y `button` son compatibles en todas; `list` y `table` solo en las que devuelven colecciones (eventos, calendarios, ACL y ajustes).
- `chart` y `timeline` quedan fuera: Calendar devuelve eventos con hora, no series.
