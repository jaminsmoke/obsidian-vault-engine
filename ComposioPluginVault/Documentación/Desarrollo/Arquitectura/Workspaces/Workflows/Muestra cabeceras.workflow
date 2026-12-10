{
	"composioWorkflowVersion": 1,
	"nodes": [
		{
			"id": "nota",
			"type": "text",
			"x": 0,
			"y": -160,
			"width": 1280,
			"height": 120,
			"text": "# Muestra de cabeceras (P119)\n\nLos **diez tipos** más variantes de Evento, para revisar la banda Unreal en claro/oscuro. No hace falta ejecutarlo: abre el archivo en el editor integrado o mira las tarjetas en Canvas. Los workflows reales de GitHub, Dataview y Templater siguen válidos; esta muestra es solo visual."
		},
		{
			"id": "evento-manual",
			"type": "text",
			"x": 0,
			"y": 0,
			"width": 290,
			"height": 150,
			"color": "6",
			"text": "```composio-workflow\ntype: event\nid: evento-manual\nevent: manual\nlabel: Actualizar\ninputs:\n  dias:\n    type: number\n    default: 21\n```"
		},
		{
			"id": "evento-abrir",
			"type": "text",
			"x": 320,
			"y": 0,
			"width": 290,
			"height": 150,
			"color": "6",
			"text": "```composio-workflow\ntype: event\nid: evento-abrir\nevent: page-open\nlabel: Al abrir la página\n```"
		},
		{
			"id": "evento-custom",
			"type": "text",
			"x": 640,
			"y": 0,
			"width": 290,
			"height": 150,
			"color": "6",
			"text": "```composio-workflow\ntype: event\nid: evento-custom\nevent: custom\nname: repos.refresh\nlabel: Señal personalizada\n```"
		},
		{
			"id": "evento-legado",
			"type": "text",
			"x": 960,
			"y": 0,
			"width": 290,
			"height": 150,
			"color": "6",
			"text": "```composio-workflow\ntype: start\nid: evento-legado\nlabel: Inicio legado\n```"
		},
		{
			"id": "herramienta",
			"type": "text",
			"x": 0,
			"y": 200,
			"width": 320,
			"height": 160,
			"color": "5",
			"text": "```composio-workflow\ntype: tool\nid: herramienta\nlabel: Listar repositorios\ntool: GITHUB_LIST_REPOSITORIES_FOR_THE_AUTHENTICATED_USER\nargs: {}\n```"
		},
		{
			"id": "llamar",
			"type": "text",
			"x": 350,
			"y": 200,
			"width": 300,
			"height": 160,
			"color": "5",
			"text": "```composio-workflow\ntype: call\nid: llamar\nlabel: Repositorios sin actividad\nworkflow: github.repositories-list\nwith: {}\noutput: repositorios\n```"
		},
		{
			"id": "consulta",
			"type": "text",
			"x": 680,
			"y": 200,
			"width": 300,
			"height": 160,
			"color": "5",
			"text": "```composio-workflow\ntype: dataview\nid: consulta\nlabel: Listar notas\nquery: LIST FROM \"Documentación\"\n```"
		},
		{
			"id": "plantilla",
			"type": "text",
			"x": 1010,
			"y": 200,
			"width": 300,
			"height": 160,
			"color": "5",
			"text": "```composio-workflow\ntype: templater\nid: plantilla\nlabel: Crear acta\ntemplate: \"Plantillas/Nota.md\"\n```"
		},
		{
			"id": "condicion",
			"type": "text",
			"x": 0,
			"y": 410,
			"width": 300,
			"height": 160,
			"color": "3",
			"text": "```composio-workflow\ntype: if\nid: condicion\nlabel: ¿Hay repositorios activos?\npath: elementos\nop: gt\nvalue: 0\n```"
		},
		{
			"id": "recorrer",
			"type": "text",
			"x": 330,
			"y": 410,
			"width": 280,
			"height": 160,
			"color": "3",
			"text": "```composio-workflow\ntype: for\nid: recorrer\nlabel: Por cada repositorio\n```"
		},
		{
			"id": "variable",
			"type": "text",
			"x": 640,
			"y": 410,
			"width": 280,
			"height": 160,
			"color": "2",
			"text": "```composio-workflow\ntype: set\nid: variable\nlabel: Guardar límite\nname: limite\nvalue: 30\n```"
		},
		{
			"id": "resultado",
			"type": "text",
			"x": 0,
			"y": 620,
			"width": 360,
			"height": 180,
			"color": "4",
			"text": "```composio-workflow\ntype: print\nid: resultado\nlabel: Mostrar tabla\nformat: table\ncolumns: []\n```"
		},
		{
			"id": "salida",
			"type": "text",
			"x": 400,
			"y": 620,
			"width": 300,
			"height": 160,
			"color": "4",
			"text": "```composio-workflow\ntype: return\nid: salida\nlabel: Devolver repositorios\nname: repositorios\n```"
		}
	],
	"edges": [
		{
			"id": "e-manual-tool",
			"fromNode": "evento-manual",
			"fromSide": "right",
			"toNode": "herramienta",
			"toSide": "left",
			"toEnd": "arrow"
		},
		{
			"id": "e-tool-if",
			"fromNode": "herramienta",
			"fromSide": "right",
			"toNode": "condicion",
			"toSide": "left",
			"toEnd": "arrow"
		},
		{
			"id": "e-if-print",
			"fromNode": "condicion",
			"fromSide": "bottom",
			"toNode": "resultado",
			"toSide": "top",
			"toEnd": "arrow",
			"label": "sí",
			"color": "4"
		},
		{
			"id": "e-abrir-call",
			"fromNode": "evento-abrir",
			"fromSide": "right",
			"toNode": "llamar",
			"toSide": "left",
			"toEnd": "arrow"
		},
		{
			"id": "e-call-for",
			"fromNode": "llamar",
			"fromSide": "right",
			"toNode": "recorrer",
			"toSide": "left",
			"toEnd": "arrow"
		},
		{
			"id": "e-for-set",
			"fromNode": "recorrer",
			"fromSide": "right",
			"toNode": "variable",
			"toSide": "left",
			"toEnd": "arrow"
		},
		{
			"id": "e-custom-return",
			"fromNode": "evento-custom",
			"fromSide": "right",
			"toNode": "salida",
			"toSide": "left",
			"toEnd": "arrow"
		}
	]
}
