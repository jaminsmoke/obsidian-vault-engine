import glob,yaml,re,collections
bad=collections.Counter(); examples=collections.defaultdict(list)
tot=0
for p in glob.glob('Documentación/Desarrollo/Conexiones/GitHub/Catálogo/*/*.md'):
    t=open(p,encoding='utf-8').read(); fm=yaml.safe_load(t.split('---',2)[1])
    if fm['estado']!='completado': continue
    tot+=1
    falta=[]
    for k in ['slug','nombre','familia','tipo','bloque_recomendado','bloque_compatible','bloque_incompatible','estado','aliases']:
        if k not in fm or fm[k] in (None,'',[]): falta.append('frontmatter:'+k)
    blk=None
    for m in re.findall(r'```composio\n(.*?)```',t,re.S):
        try:
            d=yaml.safe_load(m)
            if isinstance(d,dict) and d.get('tool')==fm['slug']: blk=d; break
        except Exception: pass
    if not blk: falta.append('sin bloque')
    else:
        if not blk.get('fields'): falta.append('sin campos')
        else:
            for f in blk['fields']:
                if not isinstance(f,dict) or 'key' not in f: falta.append('campo raro'); break
        for k in ['type','tool','label','description','submit']:
            if not blk.get(k): falta.append('bloque:'+k)
    if '```composio' in t and blk is None: falta.append('bloque con otro tool')
    if 'Respuesta verificada' not in t: falta.append('sin verificación')
    if falta:
        for f in set(falta): bad[f]+=1; examples[f].append(fm['slug'])
print('completadas',tot,'con alguna carencia',sum(1 for _ in [0]) and len(set(sum(examples.values(),[]))))
for k,v in bad.most_common(): print(f'{v:4} {k}  ej:', ', '.join(examples[k][:3]))
