{
	"nodes": [
		{
			"id": "cabecera",
			"type": "text",
			"x": 0,
			"y": 0,
			"width": 1430,
			"height": 145,
			"text": "# Repositorios sin actividad\n\nEjecuta el workflow desde **Inicio**. La rama **Sí** devuelve **repositorios** y publica sus filas. Consulta la [[Workflows/GitHub/Repositorios sin actividad/Resultados.base|Base de resultados]] o el [[Paneles/Repositorios sin actividad.md|panel]]."
		},
		{
			"id": "inicio",
			"type": "text",
			"x": 0,
			"y": 235,
			"width": 240,
			"height": 195,
			"color": "6",
			"text": "```composio-workflow\ntype: start\nid: inicio\nworkflow: github.repositorios-sin-actividad\nlabel: Inicio\ninputs:\n  dias:\n    type: number\n    default: 30\n    min: 0\n```"
		},
		{
			"id": "consulta",
			"type": "text",
			"x": 300,
			"y": 235,
			"width": 380,
			"height": 195,
			"color": "5",
			"text": "```composio-workflow\ntype: tool\nid: consulta\nlabel: Consultar GitHub\ntool: GITHUB_LIST_REPOSITORIES_FOR_THE_AUTHENTICATED_USER\npaginate:\n  path: repositories\n  pageSize: 100\n  maxPages: 20\n```"
		},
		{
			"id": "recorrer",
			"type": "text",
			"x": 740,
			"y": 235,
			"width": 250,
			"height": 195,
			"color": "5",
			"text": "```composio-workflow\ntype: for\nid: recorrer\nlabel: Por cada repositorio\n```"
		},
		{
			"id": "filtro",
			"type": "text",
			"x": 1050,
			"y": 235,
			"width": 380,
			"height": 195,
			"color": "3",
			"text": "```composio-workflow\ntype: if\nid: filtro\nlabel: ¿Supera el umbral sin push?\npath: pushed_at\nop: older-than-days\nvalue: \"{{input.dias}}\"\n```"
		},
		{
			"id": "antiguos",
			"type": "text",
			"x": 270,
			"y": 805,
			"width": 790,
			"height": 520,
			"color": "4",
			"text": "```composio-workflow\ntype: print\nid: antiguos\nlabel: Repositorios sin actividad\nformat: table\nsort:\n  path: pushed_at\n  as: date\n  direction: asc\nlink: \"{{html_url}}\"\ncolumns:\n  - path: full_name\n    label: Repositorio\n    link: true\n  - path: pushed_at\n    label: Último push\n    format: date\n  - path: archived\n    label: Archivado\n    format: boolean\n```"
		},
		{
			"id": "otros",
			"type": "text",
			"x": 1120,
			"y": 555,
			"width": 400,
			"height": 430,
			"color": "2",
			"text": "```composio-workflow\ntype: print\nid: otros\nlabel: Recientes o sin fecha\nformat: list\nitem: \"{{full_name}}\"\n```"
		},
		{
			"id": "publicar",
			"type": "text",
			"x": 610,
			"y": 550,
			"width": 430,
			"height": 195,
			"color": "4",
			"text": "```composio-workflow\ntype: return\nid: publicar\nlabel: Devolver repositorios\nname: repositorios\nbase:\n  repositorio: full_name\n  enlace: html_url\n  ultimo_push: pushed_at\n  archivado: archived\n```"
		}
	],
	"edges": [
		{
			"id": "inicio-consulta",
			"fromNode": "inicio",
			"fromSide": "right",
			"toNode": "consulta",
			"toSide": "left",
			"toEnd": "arrow"
		},
		{
			"id": "consulta-recorrer",
			"fromNode": "consulta",
			"fromSide": "right",
			"toNode": "recorrer",
			"toSide": "left",
			"toEnd": "arrow"
		},
		{
			"id": "recorrer-filtro",
			"fromNode": "recorrer",
			"fromSide": "right",
			"toNode": "filtro",
			"toSide": "left",
			"toEnd": "arrow"
		},
		{
			"id": "filtro-antiguos",
			"fromNode": "filtro",
			"fromSide": "bottom",
			"toNode": "publicar",
			"toSide": "top",
			"toEnd": "arrow",
			"label": "sí",
			"color": "4"
		},
		{
			"id": "filtro-otros",
			"fromNode": "filtro",
			"fromSide": "bottom",
			"toNode": "otros",
			"toSide": "top",
			"toEnd": "arrow",
			"label": "no",
			"color": "2"
		},
		{
			"id": "publicar-antiguos",
			"fromNode": "publicar",
			"fromSide": "bottom",
			"toNode": "antiguos",
			"toSide": "top",
			"toEnd": "arrow"
		}
	],
	"composioWorkflowVersion": 1
}
