---
tags:
  - composio
  - workpage-preview
  - gemelo
formato: markdown
pareja: Herramienta.v1-json.workpage
---

# Repositorios sin actividad

> Gemelo **Markdown** (V1): misma herramienta que `Herramienta.v1-json.workpage`. Sirve para comparar edición y presentación frente al JSON + vista del plugin.

![Banner](../../../Documentación/Desarrollo/images/panel.png)

*Herramienta GitHub · preview formato Markdown*

## Qué hace

Consulta los repositorios accesibles, filtra por días sin push y publica la Base cuando usas los valores predeterminados.

## Cómo usarla

Ejecuta la primera tarjeta para actualizar la Base (30 días). La segunda usa 90 días y solo muestra el resultado en la página.

## Workflows

```composio-workflow
type: view
workflow: github.repositorios-sin-actividad
base: "Resultados.base#Repositorios"
label: Actualizar desde GitHub
```

```composio-workflow
type: view
workflow: github.repositorios-sin-actividad
with: { dias: 90 }
output: repositorios
label: Repositorios sin push en 90 días
```

---

Comparar con: [[Herramienta.v1-json.workpage|gemelo JSON]] · panel clásico: [[Paneles/Repositorios sin actividad|Repositorios sin actividad]]
