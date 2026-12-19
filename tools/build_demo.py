"""Build the Thabat web demo: python tools/build_demo.py "<Thabat repo>"  ->  docs/"""
import re,sys,shutil,pathlib
T=pathlib.Path(sys.argv[1]); R=pathlib.Path(__file__).resolve().parent; O=R.parent/'docs'
rd=lambda p:pathlib.Path(p).read_bytes().decode('utf-8')
s=rd(T/'Thabat/Thabat.html'); ver=re.search(r"APP_VER='([0-9.]+)'",s).group(1)
def rep(a,b):
    global s
    assert s.count(a)==1,(a,s.count(a)); s=s.replace(a,b,1)
D='Thabat is a day planner built around the five prayer times. Try it in the browser with sample data: no download, no account.'
U='https://jake750.github.io/thabat-demo/'
rep('<meta charset="UTF-8">','<meta charset="UTF-8">\n<script>\n'+rd(R/'pre.js').replace('@VER@',ver)+'</script>')
rep('<title>ثبات</title>',f'<title>Thabat ثبات - live demo</title>\n<meta name="description" content="{D}">\n<meta property="og:title" content="Thabat - live demo">\n<meta property="og:description" content="{D}">\n<meta property="og:url" content="{U}">\n<meta property="og:type" content="website">')
m='setInterval(()=>folderBackup(),5*6e4);'
rep(m,m+'\n'+rd(R/'demo.js')+'\n'+rd(R/'smartchips.js')+'\n')
(O/'mushaf').mkdir(parents=True,exist_ok=True)
(O/'index.html').write_bytes(s.encode('utf-8'))
for f in ('Thabat-Roots.js','Thabat-lang-tr.js','Thabat-QalunAyat.js','LICENSE-IBM-Plex.txt','LICENSE-itshover.txt'): shutil.copy2(T/'Thabat'/f,O/f)
shutil.copy2(T/'LICENSE.txt',O/'LICENSE.txt'); shutil.copy2(T/'dev/android/res/raw/adhan_takbir.mp3',O)
for f in (T/'mushaf').glob('*.js'): shutil.copy2(f,O/'mushaf'/f.name)
(O/'.nojekyll').write_text('')
(O/'thabat-key.js').write_text('/* not used in the web demo */\n')
print('built',ver,round(sum(f.stat().st_size for f in O.rglob('*') if f.is_file())/1e6,1),'MB')
