# põe o motor, o índice e os arquivos de som no jogo
import json,re,shutil,glob,os
B='/home/claude/chao-novo/';O='/home/claude/som/out/'
s=open(B+'index.html',encoding='utf-8').read();m=open(B+'modulos/som152.js',encoding='utf-8').read().strip();ind=open(O+'indice.json').read()
m=re.sub(r'/\*INDICE152\*/\{.*?\};\n',lambda _:'/*INDICE152*/'+ind+';\n',m,count=1,flags=re.S)
a='/* =============== 142: terra arada em canteiros';assert s.count(a)==1
i=s.find('/* =============== 152: som refeito');s=s[:i]+s[s.index(a):] if i>=0 else s;s=s.replace(a,m+'\n'+a)
s=s.replace("fetch('audio/'+nome+'.mp3')","fetch('audio/v2/'+nome+'.mp3')")
v="function blip(f){if(!SOM||!AC)return;try{const t=AC.currentTime,o=AC.createOscillator()";
if v in s:s=s.replace(v,"function blip(f){return;/* a voz agora é uma só (152) */try{const t=AC.currentTime,o=AC.createOscillator()")
open(B+'index.html','w',encoding='utf-8').write(s)
os.makedirs(B+'audio/v2',exist_ok=True)
for f in glob.glob(O+'*.mp3'):shutil.copy(f,B+'audio/v2/')
print('ok',sum(os.path.getsize(f) for f in glob.glob(B+'audio/v2/*'))//1024,'KB')
