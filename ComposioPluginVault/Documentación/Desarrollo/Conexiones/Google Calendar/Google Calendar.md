---
tags:
  - composio
  - herramientas
  - googlecalendar
---

# Google Calendar

> [!summary] Eventos, calendarios, disponibilidad, ACL, ajustes y recursos
> Cada ficha es un ejemplo con una tool real de Google Calendar. La implementación de los bloques vive en [[Documentación/Desarrollo/Marcos/Marcos|Bloques]].

## Catálogo

- [[Documentación/Desarrollo/Conexiones/Google Calendar/Catálogo.base|Catálogo de tools]] — las 50 tools de Google Calendar, con tipo, familia y estado.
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

**46 de las 50 están verificadas** contra un calendario secundario y eventos de prueba el 7 de diciembre de 2026: 20 de las 22 de lectura y 26 de las 28 de escritura, con la respuesta real y un ejemplo ejecutable en cada ficha.

Todo se probó con calendarios y eventos propios; al terminar se borraron los eventos, la copia y los calendarios. No se tocó el calendario primario.

Quedan **4 en parcial**, todas por límites de Google y no del bloque:

| Tool | Motivo |
| --- | --- |
| `GOOGLECALENDAR_LIST_BUILDINGS` | { "error": { "code": 403, "message": "Request had insufficient authentication scopes.", "errors": [ { "message": "Insufficient Permission", "domain":  |
| `GOOGLECALENDAR_LIST_CALENDAR_RESOURCES` | { "error": { "code": 403, "message": "Request had insufficient authentication scopes.", "errors": [ { "message": "Insufficient Permission", "domain":  |
| `GOOGLECALENDAR_CALENDAR_LIST_DELETE` | Cannot remove calendar with ID 'b***@group.calendar.google.com' from the list. This may be because you are the owner of this calendar (owners cannot u |
| `GOOGLECALENDAR_CLEAR_CALENDAR` | Failed to clear calendar. Google only clears primary calendars; use 'primary' or the account's own email as calendar_id. Invalid request: { "error": { |

## Criterio de bloques

- `form` es el bloque de todas las fichas; las fechas van en RFC 3339 y los objetos de evento se pasan por `actions`.
- `value`, `actions` y `button` son compatibles en todas; `list` y `table` solo en las que devuelven colecciones (eventos, calendarios, ACL y ajustes).
- `chart` y `timeline` quedan fuera: Calendar devuelve eventos con hora, no series.
