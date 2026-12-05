import sys,json,pathlib,re
root=pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0,str(root.parent/'artifacts/python-tools'))
from pypdf import PdfReader
file=root/'Mohamad_Ikhsan_Haidar_AI_Portfolio.pdf'
r=PdfReader(file)
texts=[p.extract_text() or '' for p in r.pages]
links=[]
for n,p in enumerate(r.pages,1):
 for ref in p.get('/Annots',[]):
  a=ref.get_object(); action=a.get('/A',{})
  if a.get('/Subtype')=='/Link' and action.get('/URI'): links.append({'page':n,'uri':str(action['/URI']),'rect':[float(x) for x in a['/Rect']]})
checks={'pages':len(r.pages),'bytes':file.stat().st_size,'megabytes_decimal':round(file.stat().st_size/1e6,3),'a4_pages':all(abs(float(p.mediabox.width)-595.28)<1 and abs(float(p.mediabox.height)-841.89)<1 for p in r.pages),'text_characters_per_page':[len(t) for t in texts],'link_annotations':links,'unique_link_targets':len(set(l['uri'] for l in links)),'fonts_per_page':[len(p['/Resources'].get('/Font',{})) for p in r.pages]}
assert len(r.pages)==7
assert file.stat().st_size<5000000
assert checks['a4_pages']
assert all(len(t)>600 for t in texts)
full='\n'.join(texts)
assert 'Mohamad Ikhsan' in texts[0] and 'Haidar' in texts[0]
assert '0.5675' in texts[2] and '58.33%' in texts[2] and '7/12' in texts[2]
assert '12/12' in texts[3] and '6/6' in texts[3]
assert '96.8%' in texts[4] and '94.2%' in texts[4] and '5,368' in texts[4]
assert 'mhmmdikhsan09@gmail.com' in full
assert 'ikhsanhaidar09@gmail.com' not in full
assert not re.search(r'INSERT SCREENSHOT|TODO|placeholder|lorem ipsum',full,re.I)
expected=['mailto:mhmmdikhsan09@gmail.com','https://www.linkedin.com/in/mohamad-ikhsan-haidar/','https://ikhsanhaidar.mhmmdikhhsan09.workers.dev/','https://github.com/ikhsanhaidar/supportops-ai','https://github.com/ikhsanhaidar/hr-policy-rag-assistant','https://github.com/ikhsanhaidar/corn-leaf-disease-detection','https://github.com/ikhsanhaidar/project-hama-sawi','https://doi.org/10.58602/chain.v4i4.343']
for u in expected: assert u in [l['uri'] for l in links],u
(root/'verification/pdf-checks.json').write_text(json.dumps(checks,indent=2),encoding='utf-8')
(root/'verification/extracted-text.txt').write_text('\n\n'.join(f'PAGE {i+1}\n{t}' for i,t in enumerate(texts)),encoding='utf-8')
print(json.dumps({k:v for k,v in checks.items() if k!='link_annotations'},indent=2))
