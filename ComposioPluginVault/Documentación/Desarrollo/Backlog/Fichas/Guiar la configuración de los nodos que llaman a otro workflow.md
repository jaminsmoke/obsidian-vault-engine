---
estado: Por hacer
prioridad: Media
area: Workflows
categoria: UX/UI
tipo: Mejora
esfuerzo: M
orden: 720
creado: 2026-12-09
depende_de:
  - "[[Revisar el catálogo y el propósito de los nodos de workflow]]"
propuesta: P114
origen: Revisión P110 del nodo call y su formulario
cssclasses:
  - backlog
---

# Guiar la configuración de los nodos que llaman a otro workflow

## Contexto / Problema

Al insertar `call`, la paleta ya ofrece los workflows registrados. Al editarlo, `workflow` y `output` son campos libres y `with` se edita en YAML. El parser verifica el formato de esos campos. Una salida con nombre válido que el destino no devuelve se descubre al ejecutar la llamada.

## Propuesta

Reutilizar el catálogo de workflows en el formulario de `call`. Una vez elegido el destino, mostrar las entradas declaradas y las salidas nombradas que se pueden ofrecer. Indicar que dejar `output` vacío entrega el objeto con todas las salidas. Conservar la edición avanzada para referencias de entrada y permitir inspeccionar una referencia previa aunque el destino esté ausente.

## Criterios de aceptación

- [ ] Al editar el nodo se puede seleccionar el destino y ver su contrato de entradas y salidas. Los campos conservan los valores y referencias de un `call` existente.
- [ ] En un destino disponible, una salida escrita que no figura entre las declaradas se identifica antes de guardar. Si el destino no está disponible, se explica el motivo y se conserva la referencia existente.
- [ ] La ayuda explica que una salida declarada puede depender de la rama recorrida. Si la ejecución no la devuelve, se conserva el diagnóstico del motor.
- [ ] «Repositorios archivados» sigue llamando a «Repositorios sin actividad» con `dias: 60` y selecciona `repositorios`. Probar también omitir `output`, cambiar el destino y abrir una referencia histórica.

## Enlaces

- [[Llamar a un workflow desde otro Canvas]], [[Editar los demás nodos desde el inspector]] y [[Unificar el inspector de workflows en la pestaña derecha]].
- `src/modules/workspaces/workflows/ui/inspector/forms/call.ts`, `registry/lookup.ts` y `engine/run.ts`.
