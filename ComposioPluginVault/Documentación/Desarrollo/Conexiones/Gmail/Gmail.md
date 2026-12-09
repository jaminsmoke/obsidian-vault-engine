---
tags:
  - composio
  - herramientas
  - gmail
---

# Gmail

> [!summary] Correo, hilos, borradores, etiquetas y ajustes de la cuenta
> Cada ficha es un ejemplo completo con una tool real de Gmail. La implementación de los bloques vive en [[Documentación/Desarrollo/Marcos/Marcos|Bloques]].

## Catálogo

- [[Documentación/Desarrollo/Conexiones/Gmail/Catálogo.base|Catálogo de tools]] — las 63 tools de Gmail, con tipo, familia y estado.
- **29 de lectura y 34 de escritura**, repartidas en 10 familias.

| Familia | Tools |
| --- | ---: |
| Adjuntos | 1 |
| Ajustes | 11 |
| Borradores | 6 |
| Contactos | 4 |
| Etiquetas | 7 |
| Filtros y reenvío | 10 |
| Hilos | 7 |
| Historial | 2 |
| Mensajes | 13 |
| Perfil | 2 |

### Estado

**53 de las 63 tools están verificadas** contra la cuenta conectada (`usuario-02@example.com`): 28 de las 29 de lectura y 25 de las 34 de escritura, con la respuesta real en cada ficha.

Las escrituras se probaron con un caso controlado y se limpió todo: una etiqueta, correos a la propia cuenta, un borrador y un filtro temporal. Los borrados permanentes (`DELETE_MESSAGE`, `DELETE_THREAD`, `BATCH_DELETE_MESSAGES`) solo se usaron con los mensajes creados para la prueba. Al terminar, 0 mensajes, 0 borradores y 0 etiquetas de prueba, y los ajustes seguían como estaban.

Quedan **10 en parcial**, todas por permisos o por falta de datos, no por el bloque:

| Tool | Motivo |
| --- | --- |
| `GMAIL_GET_FILTER` | La cuenta no tiene filtros: 404 `notFound`. |
| `GMAIL_CREATE_FILTER`, `GMAIL_DELETE_FILTER` | 403: falta el scope `gmail.settings.basic`. |
| `GMAIL_UPDATE_IMAP_SETTINGS`, `GMAIL_UPDATE_POP_SETTINGS`, `GMAIL_UPDATE_LANGUAGE_SETTINGS`, `GMAIL_UPDATE_VACATION_SETTINGS` | 403: falta `gmail.settings.basic`. Las lecturas equivalentes sí funcionan. |
| `GMAIL_UPDATE_SEND_AS`, `GMAIL_PATCH_SEND_AS` | 403: falta `gmail.settings.basic`. |
| `GMAIL_UPDATE_CONTACT` | 400: exige una fuente `CONTACT` y la cuenta no tiene contactos guardados, solo «otros contactos». |

El panel muestra las 53 verificadas en **Lectura** y **Escritura**, y las 10 restantes en **Sin verificar**.

### Permisos que faltan

La conexión de Gmail tiene `https://mail.google.com/` y los scopes de perfil y contactos de solo lectura. Para completar las 9 bloqueadas haría falta:

- `https://www.googleapis.com/auth/gmail.settings.basic` — ajustes, filtros, reenvío y Send As.
- `https://www.googleapis.com/auth/contacts` — actualizar un contacto guardado.

**No se pueden añadir a la app gestionada.** El toolkit publica una lista cerrada de 11 scopes para `managed_app_id: ma_PMdmLgAYuw_v` y esos dos no están; una auth config gestionada con los scopes extra se crea, pero Google rechazaría el consentimiento. La única vía es una **app OAuth propia** con esos permisos: ver [[Documentación/Desarrollo/Conexiones/Gmail/Catálogo/App OAuth propia]], con los pasos y lo que desbloquea cada scope.

`GMAIL_UPDATE_CONTACT` seguirá dando 400 aunque haya permiso hasta que exista un contacto guardado (fuente `CONTACT`); la cuenta solo tiene «otros contactos».

## Criterio de bloques

- `form` es el bloque de todas las fichas: funciona igual para lectura y escritura y no supone nada sobre la forma de la respuesta.
- `value`, `actions` y `button` son compatibles en todas; `list` y `table` solo en las que devuelven colecciones.
- Los bloques genéricos se probaron contra respuestas reales sin código por tool: `value` con `path: emailAddress`, `list` sobre `labels`, `table` con tres `columns` sobre `messages` y `fields` con `props` sobre `INBOX`. La colección se resuelve sola aunque la clave no sea `items` (`messages`, `labels`, `filter`, `connections`).
- `chart` y `timeline` quedan fuera: Gmail no devuelve series temporales que merezcan un gráfico.
