---
tags:
  - composio
  - github-tool
slug: "GITHUB_COPILOT_GET_COPILOT_CLOUD_AGENT_CONFIGURATION"
nombre: "Configuración del agente en la nube de Copilot"
familia: "Copilot"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - fields
  - value
  - button
  - actions
  - form
bloque_incompatible:
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Configuración del agente en la nube de Copilot"
---

# Configuración del agente en la nube de Copilot

Tool `GITHUB_COPILOT_GET_COPILOT_CLOUD_AGENT_CONFIGURATION` · lectura · Copilot.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_COPILOT_GET_COPILOT_CLOUD_AGENT_CONFIGURATION`
- **Familia**: Copilot
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los valores de la respuesta
- **Limitaciones**: La configuración `mcp_configuration` viene a `null` cuando no se ha definido un servidor MCP.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_COPILOT_GET_COPILOT_CLOUD_AGENT_CONFIGURATION
label: Configuración del agente en la nube de Copilot
refresh: manual
props:
  - path: is_firewall_enabled
    label: "Cortafuegos MCP"
  - path: is_automations_enabled
    label: "Automatizaciones"
  - path: require_actions_workflow_approval
    label: "Aprueba los workflows de Actions"
  - path: require_write_access_for_automation_triggers
    label: "Escritura en los disparadores"
  - path: enabled_tools.codeql
    label: "CodeQL"
  - path: enabled_tools.copilot_code_review
    label: "Revisión de Copilot"
  - path: enabled_tools.dependency_vulnerability_checks
    label: "Vulnerabilidades de dependencias"
  - path: enabled_tools.secret_scanning
    label: "Secret scanning"
args:
  owner: jaminsmoke
  repo: hibernation-harness
```
