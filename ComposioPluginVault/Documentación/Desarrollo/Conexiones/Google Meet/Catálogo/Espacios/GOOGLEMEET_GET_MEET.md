---
tags:
  - composio
  - google-meet-tool
slug: "GOOGLEMEET_GET_MEET"
toolkit: "googlemeet"
nombre: "Get meet details"
familia: "Espacios"
tipo: "lectura"
bloque_recomendado:
  - form
bloque_compatible:
  - value
  - actions
  - button
  - table
bloque_incompatible:
  - chart
  - timeline
estado: "completado"
verificado: true
aliases:
  - "Get meet details"
---

# Get meet details

Tool `GOOGLEMEET_GET_MEET` · lectura · Espacios.

Parte de [[Google Meet]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada con un espacio de prueba el 7 de diciembre de 2026. Recibe el id sin el prefijo `spaces/`; con el prefijo completo la URL sale duplicada y da 404.

> [!note] Respuesta verificada
> <!DOCTYPE html> <html lang=en> <meta charset=utf-8> <meta name=viewport content="initial-scale=1, minimum-scale=1, width=device-width"> <title>Error 404 (Not Found)!!1</title> <style> *{margin:0;padding:0}html,code{font:15px/22px arial,sans-serif}html{background:#fff;color:#222;padding:15px}body{margin:7% auto 0;max-width:390px;min-height:180px;padding:30px 0 15px}* > body{background:url(//www.google.com/images/errors/robot.png) 100% 5px no-repeat;padding-right:205px}p{margin:11px 0 22px;overflow:hidden}ins{color:#777;text-decoration:none}a img{border:0}@media screen and (max-width:772px){body{background:none;margin-top:0;max-width:none;padding-right:0}}#logo{background:url(//www.google.com/images/branding/googlelogo/1x/googlelogo_color_150x54dp.png) no-repeat;margin-left:-5px}@media only screen and (min-resolution:192dpi){#logo{background:url(//www.google.com/images/branding/googlelogo/2x/googlelogo_color_150x54dp.png) no-repeat 0% 0%/100% 100%;-moz-border-image:url(//www.google.com/images/branding/googlelogo/2x/googlelogo_color_150x54dp.png) 0}}@media only screen and (-webkit-min-device-pixel-ratio:2){#logo{background:url(//www.google.com/images/branding/googlelogo/2x/googlelogo_color_150x54dp.png) no-repeat;-webkit-background-size:100% 100%}}#logo{display:inline-block;height:54px;width:150px} </style> <a href=//www.google.com/><span id=logo aria-label=Google></span></a> <p><b>404.</b> <ins>That’s an error.</ins> <p>The requested URL <code>/v2/spaces/<space_name></code> was not found on this server. <ins>That’s all we know.</ins>

## Formulario

```composio
type: form
tool: GOOGLEMEET_GET_MEET
label: "Get meet details"
description: "Retrieve details of a Google Meet space using its unique identifier."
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
tool: GOOGLEMEET_GET_MEET
label: "Ejecutar"
args:
  space_name: "<space_name>"
```
