---
estado: Bloqueado
prioridad: Media
area: Seguridad
tipo: Seguridad
esfuerzo: S
orden: 60
creado: 2026-12-08
depende_de: []
propuesta: P9
origen: Revisión seguridad Composio 2026-12-08
cssclasses:
  - backlog
---

# Detectar el cifrado débil de Linux (basic_text)

## Contexto / Problema

> [!info] Situación actual
> El plugin decide si hay cifrado con `isEncryptionAvailable()` de `safeStorage` (`src/lib/secure.ts:7-31`) y muestra el distintivo «Claves cifradas» (`src/ui/settings.ts:64`, `:254-257`).
>
> **Decisión (2026-12-08):** queda bloqueada porque [[Migrar el almacén de claves a SecretStorage de Obsidian]] absorbe este caso: SecretStorage no depende de `safeStorage`. Solo se haría como parche si la migración se retrasa.
>
> **Hoy en el código**
> - `isEncryptionAvailable()` devuelve lo que diga `safeStorage` (`src/lib/secure.ts:29`). Nunca se consulta `getSelectedStorageBackend()`.
> - Dependen de ese valor la tarjeta de estado (`src/ui/settings.ts:243-257`) y la fila «Cifrado de las claves» (`settings.ts:64`, `:103-107`).
> - `setProjectApiKey` aborta si `encryptSecret` devuelve `null` (`src/main.ts:676-682`).

## Por qué importa

> [!warning] Impacto
> En Linux sin gestor de secretos, Electron cifra con una contraseña fija (backend `basic_text`), aunque `isEncryptionAvailable()` puede devolver `true`. El plugin diría «Claves cifradas» sin protección real. En el caso contrario, sin `safeStorage`, no se puede guardar ninguna clave (`src/main.ts:676-682`). Son los puntos S8 y parte de S7 de la revisión.

## Propuesta

> [!tip] Qué haremos
> - Consultar `safeStorage.getSelectedStorageBackend()` en Linux y tratar `basic_text` como «sin cifrado real».
> - Avisar en la tarjeta de estado y en la fila «Cifrado de las claves».
> - Ofrecer una alternativa segura cuando no haya almacén del sistema: el SecretStorage de Obsidian (ver la ficha de migración a SecretStorage).
>
> **Diseño propuesto**
> - En `secure.ts`, `encryptionBackend()` devuelve `"fuerte"`, `"débil"`, `"desconocido"` o `"ninguno"`. En Linux, `getSelectedStorageBackend()` con `gnome_libsecret` o `kwallet*` es fuerte, `basic_text` es débil y cualquier otro valor es desconocido. Windows (DPAPI) y macOS (Keychain) se consideran fuertes. La documentación de Electron indica que `basic_text` significa contraseña fija en texto plano.
> - Con `débil`: distintivo ámbar «Cifrado débil», explicación y enlace al ajuste de SecretStorage cuando exista (ver [[Migrar el almacén de claves a SecretStorage de Obsidian]]). El guardado no se bloquea.
>
> **Pregunta abierta:** con `basic_text`, ¿se permite guardar la clave con aviso o se rechaza hasta tener SecretStorage? Propongo permitirlo con aviso visible, porque rechazarlo deja el plugin inservible en Linux sin gestor de secretos.
>
> **Pregunta abierta:** si la ficha de SecretStorage se hace pronto, esta pierde casi todo su valor, porque SecretStorage no depende de `safeStorage`. ¿Se mantiene como parche rápido o se absorbe en la migración?

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] Con backend `basic_text`, el distintivo pasa a aviso y explica el riesgo.
> - [ ] En Windows y macOS el comportamiento no cambia.
> - [ ] La comprobación no registra ni muestra la clave.
> - [ ] Un backend desconocido se trata como aviso suave y no como error.
> - [ ] Tests de `encryptionBackend` con `safeStorage` simulado para los cuatro casos.

## Plan / Tareas

> [!abstract] Pasos
> <!-- Pasos de implementación, en orden. -->
>
> - [ ] Añadir `encryptionBackend()` a `src/lib/secure.ts` con la comprobación de plataforma y un `try/catch` (la API puede no existir fuera de Linux).
> - [ ] Probar con un `safeStorage` simulado en un archivo nuevo de tests.
> - [ ] Usarlo en `renderStatusCard` (`settings.ts:240-291`) y en la fila «Cifrado de las claves» (`settings.ts:64`, `:103-107`).
> - [ ] Redactar el aviso y el texto de ayuda; enlazar a [[Seguridad]].
> - [ ] Resolver con Jorge las dos preguntas abiertas.

## Verificación

> [!success] Antes de cerrar
> - [ ] Tests pasan
> - [ ] Build OK
> - [ ] Probado en Obsidian
> - [ ] Docs / changelog actualizados
> - [ ] Revisión de seguridad (si aplica)

## Documentación / Enlaces

> [!note] Enlaces
> - Electron: [`safeStorage`](https://www.electronjs.org/docs/latest/api/safe-storage) (`getSelectedStorageBackend`, valores `basic_text`, `gnome_libsecret`, `kwallet*`)
> - [[Seguridad]]
> - Relacionada: [[Migrar el almacén de claves a SecretStorage de Obsidian]] (alternativa segura cuando no hay almacén del sistema).

## Implementación

> [!example]- Rellenar al terminar
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
>
> ### Resumen de lo implementado
>
> ### Archivos / commits / PR
>
> ### Decisiones y desviaciones
>
> ### Pendiente / seguimiento
>
> ### Fecha de cierre y versión
