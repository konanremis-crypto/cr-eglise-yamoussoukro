# assemble la version en ligne a la racine du depot : python3 source/construire.py source/firebase-config.json EMAIL_DU_RESPONSABLE "NOM"
import json,sys,os,shutil
R=os.path.dirname(os.path.abspath(__file__))+'/';cfg=open(sys.argv[1]).read().strip() if len(sys.argv)>1 else 'null';mail=(sys.argv[2] if len(sys.argv)>2 else '').lower();nom=sys.argv[3] if len(sys.argv)>3 else ''
h=open(R+'site/index.html').read();img=open(R+'site/logo.jpg','rb').read()
def f(a,b):
    global h
    assert h.count(a)==1,(a,h.count(a)); h=h.replace(a,b)
c=open(R+'enligne/cloud.js').read().replace('/*FIREBASE*/null/*FIN*/',cfg).replace('/*ADMIN_MAIL*/',mail).replace('/*ADMIN_NOM*/',nom)
js=lambda p:open(R+'site/'+p).read().replace('</script','<\\/script')
import re
h=re.sub(r'<meta name="claude:search"[^>]*>\n?','',h)
import hashlib
IV=hashlib.sha256(img).hexdigest()[:8];assert h.count('src="logo.jpg"')==3;h=h.replace('src="logo.jpg"','src="logo.jpg?v='+IV+'"')
import base64
assert h.count('url(filigrane.jpg)')==3;h=h.replace('url(filigrane.jpg)','var(--fil)');f(':root{',':root{--fil:url(data:image/jpeg;base64,'+base64.b64encode(open(R+'site/filigrane.jpg','rb').read()).decode()+');')
f('<link rel="preconnect" href="https://fonts.googleapis.com">','<meta name="robots" content="noindex,nofollow"><link rel="manifest" href="manifest.json"><meta name="theme-color" content="#0a1f4d"><link rel="icon" href="icone-192.png"><link rel="apple-touch-icon" href="icone-192.png"><meta name="apple-mobile-web-app-capable" content="yes">'+''.join(f'<link rel="preconnect" href="https://{x}" crossorigin>' for x in('identitytoolkit.googleapis.com','firestore.googleapis.com','securetoken.googleapis.com'))+'<link rel="preconnect" href="https://fonts.googleapis.com">')
f('<script src="exports.js"></script>',''.join(f'<script src="https://www.gstatic.com/firebasejs/10.12.2/firebase-{x}-compat.js"></script>\n' for x in('app','auth','firestore'))+'<script>'+open(R+'enligne/apercu.js').read()+'</script>\n<script>'+c+'</script>\n<script>'+js('exports.js')+'</script>')
f('<script src="app.js"></script>','<script>'+js('app.js')+'</script>')
P=R+'../';os.makedirs(P,exist_ok=True);import hashlib
v=hashlib.sha256(h.encode()).hexdigest()[:12];f('/*VERSION*/',v);open(P+'index.html','w').write(h);open(P+'version.json','w').write(json.dumps({'version':v}))
for x in('manifest.json','sw.js','README.md','icone-192.png','icone-512.png'):shutil.copy(R+'enligne/'+x,P)
shutil.copy(R+'site/logo.jpg',P);open(P+'firestore.rules','w').write(open(R+'enligne/firestore.rules').read().replace('ADMIN_MAIL',mail));open(P+'.nojekyll','w').close()
print(len(h))
