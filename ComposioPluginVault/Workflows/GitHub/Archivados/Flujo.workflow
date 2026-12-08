{
	"nodes": [
		{
			"id": "cabecera",
			"type": "text",
			"x": 0,
			"y": 0,
			"width": 1430,
			"height": 145,
			"text": "# Repositorios archivados (ejemplo de llamada)\n\nEste Canvas no consulta GitHub: llama a [[Workflows/GitHub/Repositorios sin actividad/Flujo.workflow|Repositorios sin actividad]] con `dias: 60`, se queda con los que están **archivados** y los muestra en la tabla. El recuento aparece en el pie de la tabla.\n\nEjecútalo desde **Inicio** (botón de la tarjeta). El flujo llamado no publica su Base: solo devuelve la salida **repositorios**."
		},
		{
			"id": "inicio",
			"type": "text",
			"x": 0,
			"y": 235,
			"width": 240,
			"height": 195,
			"color": "6",
			"text": "```composio-workflow\ntype: start\nid: inicio\nworkflow: github.repositorios-archivados\nlabel: Inicio\n```"
		},
		{
			"id": "llamar",
			"type": "text",
			"x": 300,
			"y": 235,
			"width": 400,
			"height": 195,
			"color": "3",
			"text": "```composio-workflow\ntype: call\nid: llamar\nlabel: Repositorios sin actividad (60 días)\nworkflow: github.repositorios-sin-actividad\nwith: { dias: 60 }\noutput: repositorios\n```"
		},
		{
			"id": "recorrer",
			"type": "text",
			"x": 760,
			"y": 235,
			"width": 250,
			"height": 195,
			"color": "5",
			"text": "```composio-workflow\ntype: for\nid: recorrer\nlabel: Por cada repositorio\n```"
		},
		{
			"id": "archivados",
			"type": "text",
			"x": 1070,
			"y": 235,
			"width": 300,
			"height": 195,
			"color": "3",
			"text": "```composio-workflow\ntype: if\nid: archivados\nlabel: ¿Está archivado?\npath: archived\nop: eq\nvalue: true\n```"
		},
		{
			"id": "resultado",
			"type": "text",
			"x": 250,
			"y": 540,
			"width": 820,
			"height": 460,
			"color": "4",
			"text": "```composio-workflow\ntype: print\nid: resultado\nlabel: Archivados\nformat: table\nlink: \"{{html_url}}\"\nsort:\n  path: pushed_at\n  as: date\n  direction: asc\ncolumns:\n  - path: full_name\n    label: Repositorio\n    link: true\n  - path: pushed_at\n    label: Último push\n    format: date\n  - path: archived\n    label: Archivado\n    format: boolean\n```"
		}
	],
	"edges": [
		{
			"id": "inicio-llamar",
			"fromNode": "inicio",
			"fromSide": "right",
			"toNode": "llamar",
			"toSide": "left",
			"toEnd": "arrow"
		},
		{
			"id": "llamar-recorrer",
			"fromNode": "llamar",
			"fromSide": "right",
			"toNode": "recorrer",
			"toSide": "left",
			"toEnd": "arrow"
		},
		{
			"id": "recorrer-archivados",
			"fromNode": "recorrer",
			"fromSide": "right",
			"toNode": "archivados",
			"toSide": "left",
			"toEnd": "arrow"
		},
		{
			"id": "archivados-resultado",
			"fromNode": "archivados",
			"fromSide": "bottom",
			"toNode": "resultado",
			"toSide": "top",
			"toEnd": "arrow",
			"label": "sí",
			"color": "4"
		}
	],
	"composioWorkflowVersion": 1
}
