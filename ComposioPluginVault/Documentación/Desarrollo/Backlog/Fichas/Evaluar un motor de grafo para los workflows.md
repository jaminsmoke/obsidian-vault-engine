---
estado: Hecho
prioridad: Media
area: Workflows
tipo: Investigación
esfuerzo: L
orden: 670
creado: 2026-12-09
completado: 2026-12-09
depende_de:
  - "[[Extensión .workflow para workflows]]"
  - "[[Reorganizar canvas y nodos como node graph]]"
propuesta: P103
origen: Revisión del árbol de src con el usuario
cssclasses:
  - backlog
---

# Evaluar un motor de grafo para los workflows

## Decisión

El archivo `.workflow` se abre directamente en la vista gráfica de Composio Tools, con el lienzo compilado desde C++ a WebAssembly. El archivo conserva el formato de Canvas y el ejecutor del plugin sigue a cargo de los eventos, los datos, las herramientas y los resultados. Los archivos `.canvas` conservan la vista nativa. Si falla el arranque del lienzo, la vista ofrece abrir el workflow en Canvas.

Se pueden añadir y quitar nodos y conexiones desde el propio archivo. El clic derecho ofrece el catálogo de nodos, la edición de la selección, deshacer, rehacer y encuadrar. El editor usa el mismo selector de herramientas de lectura que Canvas y guarda las posiciones, los puertos y la configuración en el documento.

## Verificación

- [x] Abrir la vista integrada desde un `.workflow` existente en Obsidian 1.15.1.
- [x] Añadir un nodo mediante el menú de clic derecho y comprobar que el guardado cambia el archivo. Deshacer recuperó el contenido original en la bóveda de pruebas.
- [x] Conservar los identificadores de las tarjetas, los metadatos ajenos al editor y las conexiones al guardar y volver a abrir. Los casos de edición directa y referencia numérica están cubiertos por pruebas.
- [x] Ejecutar `Workspaces/GitHub/Repositories List/Flujo.workflow` en la bóveda de trabajo con la conexión existente de Composio. La ejecución completó los tres nodos y devolvió **51 repositorios** en esa pasada.
- [x] Retirar la carpeta de prototipos. El código C++ quedó junto al módulo del editor y el procedimiento de compilación en `scripts/workflow-wasm/README.md`.

## Mediciones

En una pasada dentro de Obsidian 1.15.1 se abrió el mismo documento con las dos vistas. Los tiempos se tomaron desde la apertura del archivo hasta que el grafo fue visible. La prueba se hizo con el plugin cargado.

| Escenario | Vista integrada WASM | Canvas nativo | Frames del lienzo WASM en 0,9 s de reposo |
| --- | ---: | ---: | ---: |
| 7 nodos de workflow | 50,1 ms | 64,6 ms | 0 |
| 56 nodos de workflow | 63,6 ms | 80,2 ms | 0 |

El piloto web anterior midió el coste de dibujo durante el paneo en 0,8 ms de mediana y 1,0 ms en el percentil 95, tanto con 7 como con 56 nodos. Las cifras de apertura en Obsidian y las cifras de dibujo en Chrome describen operaciones distintas. El build local del plugin con el motor incluido rondó 1,5 MB sin comprimir.

## Alternativas evaluadas

| Opción | Observación de la revisión |
| --- | --- |
| Canvas nativo | Referencia de integración y compatibilidad con los documentos existentes. Su modelo de puertos está ligado a los lados de la tarjeta. |
| DOM propio y `@xyflow/system` | La sonda compartía dibujo de tarjetas y aristas. La diferencia más repetible estaba en el montaje. |
| React Flow y X6 | Dibujaron el mismo workflow y pasaron las pruebas de navegación. El montaje y el peso fueron mayores en la comparación web de 63 nodos. |
| Dear ImGui e imgui-node-editor en WASM | Permitieron implementar pines tipados, trazas visuales y edición del `.workflow` directamente en una vista propia de Obsidian. |

Integrado en `main` y publicado en [Composio Tools 0.7.0](https://github.com/jaminsmoke/obsidian-composio-tools/releases/tag/0.7.0). La versión publicada se instaló en la bóveda de trabajo y abrió «Repositories List» en el editor integrado con sus tres nodos y dos conexiones.

Relacionado con [[Extensión .workflow para workflows]] y [[Dar a los nodos un aspecto de grafo como Unreal]].
