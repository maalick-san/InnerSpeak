import pathlib,re,base64,mimetypes
t=pathlib.Path('index.html').read_text()
s=t.replace('<link rel="stylesheet" href="scrollcraft.css">','<style>'+pathlib.Path('scrollcraft.css').read_text()+'</style>')
s=s.replace('<script src="scrollcraft.js"></script>','<script>'+pathlib.Path('scrollcraft.js').read_text().replace('</script>','<\\/script>')+'</script>')
def u(f):
    f=pathlib.Path(f); return 'data:%s;base64,%s'%(mimetypes.guess_type(f.name)[0],base64.b64encode(f.read_bytes()).decode())
a="var LOGO = function (i) { return 'assets/client-' + (i < 9 ? '0' : '') + (i + 1) + '.jpg'; };"
assert a in s
s=s.replace(a,"var WALL = "+repr([u('assets/client-%02d.jpg'%i) for i in range(1,25)])+";\nvar LOGO = function (i) { return WALL[i]; };")
s=re.sub(r'(?<=["\'])(assets/[A-Za-z0-9_.-]+\.(?:png|jpg))(?=["\'])',lambda m:u(m.group(1)),s)
assert 'assets/' not in s
pathlib.Path('../AL-Agency-website-v31.html').write_text(s)
a=re.sub(r'<!doctype html>\s*','',s,flags=re.I); a=re.sub(r'<html[^>]*>\s*','',a); a=re.sub(r'</?head>\s*','',a); a=re.sub(r'</?body>\s*','',a).replace('</html>','')
a=re.sub(r'<meta charset[^>]*>\s*|<meta name="viewport"[^>]*>\s*|<link rel="icon"[^>]*>\s*','',a)
assert a.lstrip().startswith('<title>AL Agency</title>')
pathlib.Path('../AL-Agency-artifact.html').write_text(a); print(len(s),len(a))
