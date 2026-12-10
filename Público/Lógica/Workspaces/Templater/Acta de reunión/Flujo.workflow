{
	"nodes":[
		{"id":"inicio","type":"text","x":0,"y":0,"width":330,"height":260,"text":"```composio-workflow\ntype: event\nid: inicio\nevent: manual\nworkflow: templater.acta-reunion\nvalue:\n  titulo: Revisión semanal\n  fecha: \"2026-12-09\"\n  proyecto: Composio Tools\n```"},
		{"id":"acta","type":"text","x":390,"y":0,"width":430,"height":240,"text":"```composio-workflow\ntype: templater\nid: acta\nlabel: Crear acta\ntemplate: \"Workspaces/Templater/Acta de reunión/Plantilla.md\"\nfolder: \"Workspaces/Templater/Acta de reunión/Actas\"\nname: \"{{item.fecha}} {{item.titulo}}\"\n```"},
		{"id":"salida","type":"text","x":870,"y":0,"width":320,"height":190,"text":"```composio-workflow\ntype: return\nid: salida\nname: acta\nlabel: Devolver ruta\n```"}
	],
	"edges":[
		{"id":"inicio-acta","fromNode":"inicio","fromSide":"right","toNode":"acta","toSide":"left","toEnd":"arrow"},
		{"id":"acta-salida","fromNode":"acta","fromSide":"right","toNode":"salida","toSide":"left","toEnd":"arrow"}
	],
	"composioWorkflowVersion":1
}
