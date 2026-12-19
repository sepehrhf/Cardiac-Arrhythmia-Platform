from pathlib import Path
import xml.etree.ElementTree as ET
import json
base=Path(__file__).resolve().parents[1]
r=ET.parse(base/'model/model.pmml.xml').getroot()
n={'p':r.tag.split('}')[0][1:]}
t=r.find('p:TreeModel',n)
assert t.get('algorithmName')=='C5' and t.get('functionName')=='classification'
def node(x):
    a={'id':int(x.get('id')),'score':int(x.get('score')),'count':int(x.get('recordCount')),'distribution':{s.get('value'):float(s.get('confidence')) for s in x.findall('p:ScoreDistribution',n)}}
    q=x.find('p:SimplePredicate',n)
    if q is not None:
        assert q.get('operator') in ('lessOrEqual','greaterThan')
        a['rule']=[q.get('field'),q.get('operator'),float(q.get('value'))]
    else:
        assert x.find('p:True',n) is not None
    a['children']=[node(y) for y in x.findall('p:Node',n)]
    assert len(a['children']) in (0,2)
    return a
m={'tree':node(t.find('p:Node',n)),'fields':{x.get('name'):float(x.get('importance')) for x in t.findall('p:MiningSchema/p:MiningField',n) if x.get('usageType')=='active'}}
(base/'assets/model.js').write_text('const MODEL = '+json.dumps(m,separators=(',',':'))+';\nif(typeof module!=="undefined") module.exports=MODEL;',encoding='utf-8')
