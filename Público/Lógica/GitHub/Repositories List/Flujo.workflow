{
	"composioWorkflowVersion": 1,
	"nodes": [
		{
			"id": "inicio-card",
			"type": "text",
			"x": -14,
			"y": -7,
			"width": 280,
			"height": 140,
			"color": "6",
			"text": "```composio-workflow\ntype: event\nid: inicio\nevent: manual\nworkflow: github.repositories-list\nlabel: Inicio\n```"
		},
		{
			"id": "consulta-card",
			"type": "text",
			"x": 340,
			"y": -5,
			"width": 400,
			"height": 200,
			"color": "5",
			"text": "```composio-workflow\ntype: tool\nid: consulta\nlabel: Listar repositorios\ntool: GITHUB_LIST_REPOSITORIES_FOR_THE_AUTHENTICATED_USER\npaginate:\n  path: repositories\n  pageSize: 100\n  maxPages: 20\n```"
		},
		{
			"id": "salida-card",
			"type": "text",
			"x": 756,
			"y": -5,
			"width": 300,
			"height": 160,
			"color": "4",
			"text": "```composio-workflow\ntype: return\nid: salida\nlabel: Devolver repositorios\nname: repositorios\n```"
		}
	],
	"edges": [
		{
			"id": "e1",
			"fromNode": "inicio-card",
			"fromSide": "right",
			"toNode": "consulta-card",
			"toSide": "left",
			"toEnd": "arrow"
		},
		{
			"id": "e2",
			"fromNode": "consulta-card",
			"fromSide": "right",
			"toNode": "salida-card",
			"toSide": "left",
			"toEnd": "arrow"
		}
	]
}
