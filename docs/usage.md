---
tags:
  - composio
  - plugin
  - uso
---

# 🖥️ Panel y uso

## Abrir el panel

- Icono de puzzle en la barra lateral.
- Comando **Abrir panel de Composio**.
- Elemento **Composio** de la barra de estado.

![[panel.png|380]]

## Configuración

La instalación y los ajustes comunes están en la sección [Configuration del README](https://github.com/jaminsmoke/obsidian-composio-tools#configuration). Usa la clave de tu proyecto y el User ID con el que vinculaste tus cuentas. Si es tu primera conexión, puedes empezar con `obsidian-user`.

Sin clave guardada, el **asistente de configuración** se abre solo (comando *Abrir el asistente de configuración de Composio*, o el botón en Ajustes). Guía crear la clave, probarla, conectar una app e insertar un bloque de ejemplo; se puede saltar y volver a abrir. La tarjeta de estado incluye un **semáforo de seguridad** (almacén, alcance, escritura, toolkits, URL base).

Al guardar la Project API key, el plugin la prueba contra Composio y muestra el resultado bajo el campo. Si Composio la rechaza (401 o 403) se conserva la clave anterior; un fallo de red no descarta la nueva.

![[ajustes.png|440]]

## Agentes: CLI primero

El **CLI oficial de Obsidian** es la vía preferida para trabajar con la bóveda: notas, búsqueda, comandos, ajustes, historial, consola y revisiones visuales con capturas. Funciona en segundo plano y no necesita PowerShell ni traer la ventana al frente.

El **MCP local** (Local REST API) queda como alternativa estructurada para contenido, parches con `ifMatch` y eventos. Comparativa en [[Agents]].

### MCP local

El plugin **Local REST API** puede exponer un servidor MCP con acceso a la bóveda (lectura/escritura, búsqueda, comandos). La URL, el certificado y la clave van en la configuración del propio plugin; no las pegues en notas ni las subas al repo. Obsidian tiene que estar abierto: si se cierra, el agente pierde la conexión. Detalles de esta máquina: nota privada `Privado/Entorno local` (fuera de git).



## Conexiones

Pestaña **Conexiones** del panel:

- Lista las apps disponibles. Las cuentas visibles corresponden al User ID activo.
- Subpestañas **Todas** / **Conectadas**, búsqueda local y búsqueda en el catálogo completo.
- **Conectar** abre el Connect Link en el navegador del sistema (no en una ventana de Obsidian, que lo bloquea como ventana emergente) y espera hasta que la cuenta queda `ACTIVE`.
- Una app conectada muestra sus cuentas activas (con el correo cuando Composio lo da) y sigue ofreciendo **Añadir cuenta**: Composio admite varias cuentas por app, como dos buzones de Gmail.
- **Refrescar** vuelve a consultar los estados y las cuentas.

![[conexiones.png|380]]

El comando **Conectar una app con Composio** sigue disponible y usa el mismo flujo.

## Ejecutar una tool

1. Abre el panel.
2. Busca por nombre, toolkit o slug.
3. Selecciona la tool.
4. Si hay varias cuentas para esa app, elige una. Con una sola se muestra cuál se usará.
5. Rellena el formulario y pulsa **Ejecutar**. La confirmación de escritura incluye la cuenta elegida.

**Usar nota actual** rellena los campos de contenido con la nota abierta.
**Insertar resultado** pega el JSON en la nota.

## Herramientas por grupos

**Lectura** y **Escritura** agrupan las fichas completadas con una ejecución documentada (`verificado: true`). **Ejemplos documentados** reúne las fichas completadas que aún no tienen esa marca. **Sin verificar** recoge las restantes, incluidas las parciales y las herramientas sin ficha. Cada grupo es plegable y muestra su contador.

## Insertar un bloque desde el panel

En el detalle de la tool, debajo de **Ejecutar**, aparece **Insertar bloque** cuando hay un tipo disponible:

1. Elige el tipo de bloque en el desplegable.
2. Con la nota abierta en modo edición, sitúa el cursor y pulsa **Insertar**.

El desplegable respeta la ficha de la tool: primero los bloques **recomendados**, después los **compatibles**, y excluye los incompatibles. Cuando hay un ejemplo para esa herramienta y ese tipo, el panel lo recupera de la ficha. En una bóveda sin catálogo puede generar un bloque básico desde el esquema.

El bloque insertado incluye la cuenta elegida en `account`. Al preparar una nota para compartir, quita ese campo y usa datos de ejemplo. Cuando vayas a ejecutar un ejemplo, reemplaza los valores `RECURSO_EJEMPLO_…` y los correos de `example.com` por los de tu entorno de prueba. Si tienes varias cuentas y preparas el bloque a mano, indica la cuenta con su alias o ID.

Con el **modo seguro** activo (Ajustes), fuera de las carpetas de confianza los bloques de lectura y el código inline muestran «Cargar» en lugar de consultar Composio al abrir la nota. Detalle en [[Seguridad]].

![[panel-grupos.png|380]]

## Workspaces

En Ajustes, **Usar Workspaces** (con Project API key) activa la raíz `Workspaces/`: paquetes con `workspace.json`, workflows `.workflow` y work pages. El explorador muestra etiquetas y un «+» para crear family, workspace, workflow o work page. Detalle y nodos en [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]]. Ejemplo canónico: [[Workspaces/GitHub/Repositories List/Repositories List.workpage|Repositories List]].

## Estado actual

- El [[Conexiones|catálogo de la bóveda]] tiene 1.769 fichas de herramientas. Los estados de partida son 383 verificadas, 1.075 con un ejemplo documentado y 311 sin verificar.
- Panel con pestañas **Herramientas** y **Conexiones**, con caché en disco para abrir sin red.
