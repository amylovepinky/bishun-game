# Build zhuyin (Bopomofo) fonts + polyphone DB for 筆順小畫家.
# usage: python3 zhuyin.py <game_dir> <bpmfvs_repo_dir>
# Font: BpmfZihiKaiStd (字嗨注音標楷, SIL OFL 1.1, https://github.com/ButTaiwan/bpmfvs)
import sys,re,json,glob,subprocess,os
G,BP=sys.argv[1],sys.argv[2]
src=open(G+'/src.html').read()
ui=set(c for c in src if ord(c)>0x2000 and not (0x1F000<=ord(c)<=0x1FFFF) and not (0xFE00<=ord(c)<=0xFE0F))|set(chr(c) for c in range(0x3105,0x3130))|set('ˊˇˋ˙')
allc=set()
for f in glob.glob(G+'/d/s*.json'): allc|=set(json.load(open(f)).keys())
open('/tmp/zy_base.txt','w').write(''.join(sorted(ui)))
open('/tmp/zy_ext.txt','w').write(''.join(sorted(allc-ui)))
font=BP+'/fonts/BpmfZihiKaiStd-Regular.ttf'
for n,out in (('base',G+'/zy_base.woff2'),('ext',G+'/d/zyx.woff2')):
    subprocess.run(['pyftsubset',font,'--text-file=/tmp/zy_%s.txt'%n,'--unicodes=U+E01E0-E01EF','--layout-features=*','--flavor=woff2','--output-file='+out,'--no-hinting','--desubroutinize'],check=True,stderr=subprocess.DEVNULL)
# readings order used by the font (IVS E01E0+i)
order={}
for line in open(BP+'/phonetic/phonic_table_Z.txt',encoding='utf-8'):
    p=line.rstrip('\n').split('\t')
    if len(p)>=4: order[p[0]]=p[3:]
db={}
want=ui|allc
for line in open(BP+'/ime/poyin_db.txt',encoding='utf-8'):
    m=re.match(r'^\[(.)[\]\}] (\S+)\t?(.*)$',line.rstrip('\n'))
    if not m: continue
    c,rd,pats=m.groups()
    if c not in want or c not in order or rd not in order[c]: continue
    idx=order[c].index(rd)
    ps=[x for x in pats.split('/') if x and '*' in x]
    if idx==0 and not ps: continue
    db.setdefault(c,[]).append([idx,ps])
ov=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'zy_overrides.json'),encoding='utf-8'))
for c in ov['drop']: db.pop(c,None)
for c,(rd,ps) in ov['add'].items():
    if c in order and rd in order[c]: db.setdefault(c,[]).insert(0,[order[c].index(rd),[p.replace('*','*') for p in ps]])
    else: print('override reading not found',c,rd)
# keep only chars that have a non-default reading somewhere
db={c:v for c,v in db.items() if any(i>0 for i,_ in v)}
zyr={c:order[c] for c in (want) if c in order and '\u3400'<=c<='\u9fff'}
json.dump(zyr,open(G+'/zyr.json','w'),ensure_ascii=False,separators=(',',':'))
json.dump(db,open(G+'/zydb.json','w'),ensure_ascii=False,separators=(',',':'))
print('ui',len(ui),'ext',len(allc-ui),'db chars',len(db),'db bytes',os.path.getsize(G+'/zydb.json'),'base',os.path.getsize(G+'/zy_base.woff2'),'ext',os.path.getsize(G+'/d/zyx.woff2'))
