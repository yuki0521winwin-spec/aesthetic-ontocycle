"""Read a local upstream checkout only. Requires rdflib==7.1.4; does not execute upstream code."""
import hashlib, json, subprocess, sys
from pathlib import Path
import rdflib
from rdflib import Graph, RDF, OWL
root = Path(sys.argv[1]).resolve()
revision = subprocess.check_output(['git','rev-parse','HEAD'], cwd=root, text=True).strip()
paths = subprocess.check_output(['git','ls-tree','-r','--name-only','HEAD'], cwd=root, text=True).splitlines()
results = []
for name in sorted(p for p in paths if p.endswith('.ttl')):
    data = (root / name).read_bytes()
    record = {'path':name, 'sha256':hashlib.sha256(data).hexdigest()}
    try:
        graph = Graph().parse(data=data, format='turtle')
        record.update(status='parsed', triples=len(graph))
        if name.endswith('/aisthetics-core.ttl'):
            record.update(classes=len(set(graph.subjects(RDF.type,OWL.Class))),
                objectProperties=len(set(graph.subjects(RDF.type,OWL.ObjectProperty))),
                datatypeProperties=len(set(graph.subjects(RDF.type,OWL.DatatypeProperty))),
                imports=sorted(map(str,graph.objects(None,OWL.imports))))
    except Exception as error:
        record.update(status='error', error=str(error).splitlines()[0])
    results.append(record)
print(json.dumps({'revision':revision,'parser':'rdflib '+rdflib.__version__,
    'trackedFiles':len(paths),'licenseFileCandidates':[p for p in paths if any(w in p.lower() for w in ['license','licence','copying','notice'])],
    'scope':'Turtle syntax only; no inference, external imports, or reproduction of LLM pipeline',
    'files':results}, indent=2))
