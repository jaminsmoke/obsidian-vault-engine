import glob,yaml,re,collections
ev=0; noev=[]; anal=0
for p in glob.glob('Documentación/Desarrollo/Conexiones/GitHub/Catálogo/*/*.md'):
    t=open(p,encoding='utf-8').read(); fm=yaml.safe_load(t.split('---',2)[1])
    if fm['estado']!='completado': continue
    if 'Respuesta verificada' in t: continue
    anal+=1
    m=re.search(r'\*\*Limitaci[oó]n(?:es)?\*\*: (.+)',t)
    lim=(m.group(1) if m else '').strip()
    concreto = bool(re.search(r'devuelve|responde|obtuv|verific|`', lim, re.I)) and bool(re.search(r'\d', lim))
    if concreto: ev+=1
    else: noev.append((fm['slug'],lim[:70]))
print('sin recuadro',anal,'con evidencia',ev,'sin evidencia',len(noev))
for s,l in noev[:15]: print(' ',s,'|',l)
