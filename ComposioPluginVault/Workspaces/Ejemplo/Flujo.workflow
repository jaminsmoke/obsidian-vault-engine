{
	"composioWorkflowVersion": 1,
	"nodes": [
		{
			"id": "inicio-card",
			"type": "text",
			"x": 0,
			"y": 0,
			"width": 280,
			"height": 140,
			"color": "6",
			"text": "```composio-workflow\ntype: start\nid: inicio\nworkflow: ejemplo.minimo\nlabel: Inicio\n```"
		},
		{
			"id": "salida-card",
			"type": "text",
			"x": 320,
			"y": 0,
			"width": 280,
			"height": 140,
			"color": "4",
			"text": "```composio-workflow\ntype: print\nid: salida\nlabel: Listo\nformat: text\n```"
		}
	],
	"edges": [
		{
			"id": "e1",
			"fromNode": "inicio-card",
			"fromSide": "right",
			"toNode": "salida-card",
			"toSide": "left",
			"toEnd": "arrow"
		}
	]
}
