{
	"nodes":[
		{"id":"inicio","type":"text","x":0,"y":0,"width":300,"height":250,"color":"6","text":"```composio-workflow\ntype: event\nid: inicio\nevent: manual\nworkflow: dataview.cobertura-herramientas\nlabel: Inicio\ninputs:\n  limite:\n    type: number\n    default: 50\n    min: 1\n    max: 200\n```"},
		{"id":"cobertura","type":"text","x":360,"y":0,"width":430,"height":260,"color":"5","text":"```composio-workflow\ntype: dataview\nid: cobertura\nlabel: Cobertura por toolkit\nlimit: 200\nquery: |-\n  TABLE length(rows) AS Total\n  FROM \"Documentación/Desarrollo/Conexiones\"\n  WHERE toolkit\n  GROUP BY toolkit\n  SORT length(rows) DESC\n  LIMIT {{input.limite}}\n```"},
		{"id":"salida","type":"text","x":850,"y":0,"width":320,"height":190,"color":"4","text":"```composio-workflow\ntype: return\nid: salida\nname: cobertura\nlabel: Devolver cobertura\n```"}
	],
	"edges":[
		{"id":"inicio-cobertura","fromNode":"inicio","fromSide":"right","toNode":"cobertura","toSide":"left","toEnd":"arrow"},
		{"id":"cobertura-salida","fromNode":"cobertura","fromSide":"right","toNode":"salida","toSide":"left","toEnd":"arrow"}
	],
	"composioWorkflowVersion":1
}
