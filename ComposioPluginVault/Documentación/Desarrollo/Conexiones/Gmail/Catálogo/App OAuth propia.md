---
tags:
  - composio
  - gmail-tool
estado: "pendiente"
---

# App OAuth propia de Gmail

La conexión de Gmail usa la app OAuth **gestionada por Composio** (`ac_KmOgqB3Uyh1S`, `managed_app_id: ma_PMdmLgAYuw_v`). Sus scopes no son editables: el propio toolkit publica la lista cerrada que esa app puede pedir, y **no incluye** ni `gmail.settings.basic` ni la escritura de contactos.

```
https://www.googleapis.com/auth/userinfo.profile
https://www.googleapis.com/auth/userinfo.email
https://www.googleapis.com/auth/contacts.readonly
https://www.googleapis.com/auth/contacts.other.readonly
https://www.googleapis.com/auth/profile.language.read
https://www.googleapis.com/auth/user.addresses.read
https://www.googleapis.com/auth/user.birthday.read
https://www.googleapis.com/auth/user.emails.read
https://www.googleapis.com/auth/user.phonenumbers.read
https://www.googleapis.com/auth/profile.emails.read
https://mail.google.com/
```

Se comprobó creando una auth config gestionada con los scopes extra: Composio la acepta, pero el catálogo del toolkit sigue ofreciendo solo esos 11, así que Google rechazaría el consentimiento. La config se borró sin dejar cuentas.

## Lo que desbloquea

| Scope | Tools |
| --- | --- |
| `gmail.settings.basic` | `GMAIL_CREATE_FILTER`, `GMAIL_DELETE_FILTER`, `GMAIL_GET_FILTER`, `GMAIL_UPDATE_IMAP_SETTINGS`, `GMAIL_UPDATE_POP_SETTINGS`, `GMAIL_UPDATE_LANGUAGE_SETTINGS`, `GMAIL_UPDATE_VACATION_SETTINGS`, `GMAIL_UPDATE_SEND_AS`, `GMAIL_PATCH_SEND_AS` |
| `contacts` | `GMAIL_UPDATE_CONTACT` |

`GMAIL_GET_FILTER` no depende del scope sino de que exista un filtro: se crea uno temporal, se lee y se borra. `GMAIL_UPDATE_CONTACT` necesita además **un contacto guardado** (fuente `CONTACT`); con la cuenta en 0 contactos, la API responde 400 aunque el permiso esté.

Con la app propia y un contacto de prueba, las 63 tools quedarían verificadas.

## Crear la app

1. Crea o elige un proyecto: https://console.cloud.google.com/projectcreate
2. Activa las dos APIs:
   - https://console.cloud.google.com/apis/library/gmail.googleapis.com
   - https://console.cloud.google.com/apis/library/people.googleapis.com
3. En **Google Auth Platform → Branding** (o *OAuth consent screen*), tipo **External**, y añádete como **test user**. No hace falta verificación: en modo *Testing* la app funciona para esos usuarios con el aviso de «app no verificada».
4. En **Data Access → Add or remove scopes**, añade:
   - `https://mail.google.com/`
   - `https://www.googleapis.com/auth/gmail.settings.basic`
   - `https://www.googleapis.com/auth/contacts`
   - `https://www.googleapis.com/auth/contacts.readonly`
   - `https://www.googleapis.com/auth/userinfo.profile`
   - `https://www.googleapis.com/auth/userinfo.email`
5. En **Clients → Create client → Web application**, añade el redirect URI exacto:
   ```
   https://backend.composio.dev/api/v1/auth-apps/add
   ```
6. Copia el **Client ID** y el **Client secret**.

## Conectarla en Composio

Dos caminos, el resultado es el mismo:

- **Panel de Composio**: *Auth configs → Gmail → OAuth credentials propias*, pega el par y los seis scopes, y guarda.
- **API**: con el par se crea la config (`auth_config` de tipo `use_custom_auth`, `credentials.client_id`, `credentials.client_secret` y `credentials.scopes`), se genera el enlace con `POST /connected_accounts/link` y se aprueba desde el navegador.

Después hay que **reconectar** `usuario-02@example.com` contra esa config: el token actual no gana scopes con el tiempo, hay que volver a pasar por el consentimiento.

> [!warning] Dos configs para el mismo toolkit
> Mientras convivan la gestionada y la propia, la sesión del plugin puede seguir usando la gestionada. Cuando la nueva cuenta esté verificada, hay que borrar la config y la cuenta antiguas para que quede una sola conexión de Gmail, o indicar la auth config en la sesión.

## Cómo comprobar qué cae

Tras reconectar, relanzar las 9 bloqueadas con argumentos neutros y reversibles (filtro temporal, ajustes con los valores actuales, send-as sin cambios) y confirmar 200. Al terminar, borrar el filtro y comprobar que los ajustes siguen como estaban.
