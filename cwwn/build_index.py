#!/usr/bin/env python3
"""倪柝聲文集線上索引：讀取來源網站，產生 data/ 內的索引檔。
索引只記「哪個詞出現在哪一篇第幾段」，不存放文集內文。
用法：python build_index.py [--catalog-only] [--limit N]"""
import argparse,collections,hashlib,json,os,re,sys,time,urllib.parse as U,urllib.request as R
from bs4 import BeautifulSoup
import opencc
ap=argparse.ArgumentParser()
ap.add_argument('--root',default='http://www.christiansquare.org/倪柝聲文集/倪柝声文集的目录.htm')
ap.add_argument('--out',default='data');ap.add_argument('--cache',default='.cache')
ap.add_argument('--catalog-only',action='store_true');ap.add_argument('--limit',type=int,default=0)
ap.add_argument('--delay',type=float,default=.4)
A=ap.parse_args()
HERE=os.path.dirname(os.path.abspath(__file__))
MAP=str.maketrans(*json.load(open(os.path.join(HERE,'data','norm.json'),encoding='utf8')))
norm=lambda s:s.translate(MAP).replace('召会','教会')
tw=opencc.OpenCC('s2tw').convert
def show(s):
    s=re.sub(r'\s+',' ',s.replace('\u3000',' ')).strip()
    return tw(s).replace('計劃','計畫').replace('靈脩','靈修').replace('屬錄人','屬靈人')
def enc(u):
    p=U.urlsplit(u);return U.urlunsplit((p.scheme,p.netloc,U.quote(U.unquote(p.path)),'',''))
def join(b,h):return U.urljoin(enc(b),U.quote(U.unquote(h.split('#')[0].replace('\\','/')),safe='/.:'))
def get(url):
    os.makedirs(A.cache,exist_ok=True);f=os.path.join(A.cache,hashlib.sha1(enc(url).encode()).hexdigest())
    if os.path.exists(f):return open(f,encoding='utf8').read()
    for i in range(4):
        try:
            b=R.urlopen(R.Request(enc(url),headers={'User-Agent':'CWWN-index-builder/1.0'}),timeout=40).read();break
        except Exception as e:
            if getattr(e,'code',0)==404 or i==3:raise
            time.sleep(3*(i+1))
    m=re.search(rb'charset=["\']?([\w-]+)',b[:3000],re.I);c=(m.group(1).decode() if m else 'utf-8').lower()
    if c in('gb2312','gbk','x-gbk'):c='gb18030'
    if b[:2] in(b'\xff\xfe',b'\xfe\xff'):c='utf-16'
    try:t=b.decode(c)
    except(UnicodeDecodeError,LookupError):
        try:t=b.decode('utf-8')
        except UnicodeDecodeError:t=b.decode('gb18030','replace')
    open(f,'w',encoding='utf8').write(t);time.sleep(A.delay);return t
soup=lambda t:BeautifulSoup(t,'html.parser')
def lines(node):
    """依 <br>/<p> 切段，回傳 [(文字, 是否粗體)]"""
    out=[];buf=[]
    def flush():
        t=re.sub(r'\s+',' ',''.join(x for x,_ in buf).replace('\u3000',' ')).strip()
        n=sum(len(x.strip()) for x,_ in buf) or 1
        if t:out.append((t,sum(len(x.strip()) for x,b in buf if b)/n>.8))
        buf.clear()
    def walk(n,b):
        for c in n.children:
            nm=getattr(c,'name',None)
            if nm is None:
                if type(c).__name__=='NavigableString':buf.append((str(c).replace('\r',' ').replace('\n',' '),b))
            elif nm in('script','style','head','title'):continue
            elif nm=='br':flush()
            else:
                blk=nm in('p','div','td','tr','table','h1','h2','h3','h4','li')
                if blk:flush()
                st=(c.get('style') or '').replace(' ','').lower()
                walk(c,b or nm in('b','strong','h1','h2','h3','h4') or 'font-weight:bold' in st or 'font-weight:700' in st)
                if blk:flush()
    walk(node,False);flush();return out
# ---------- 經節 ----------
AB='创 出 利 民 申 书 士 得 撒上 撒下 王上 王下 代上 代下 拉 尼 斯 伯 诗 箴 传 歌 赛 耶 哀 结 但 何 珥 摩 俄 拿 弥 鸿 哈 番 该 亚 玛 太 可 路 约 徒 罗 林前 林后 加 弗 腓 西 帖前 帖后 提前 提后 多 门 来 雅 彼前 彼后 约壹 约贰 约叁 犹 启'.split()
FU='创世记 出埃及记 利未记 民数记 申命记 约书亚记 士师记 路得记 撒母耳记上 撒母耳记下 列王纪上 列王纪下 历代志上 历代志下 以斯拉记 尼希米记 以斯帖记 约伯记 诗篇 箴言 传道书 雅歌 以赛亚书 耶利米书 耶利米哀歌 以西结书 但以理书 何西阿书 约珥书 阿摩司书 俄巴底亚书 约拿书 弥迦书 那鸿书 哈巴谷书 西番雅书 哈该书 撒迦利亚书 玛拉基书 马太福音 马可福音 路加福音 约翰福音 使徒行传 罗马书 哥林多前书 哥林多后书 加拉太书 以弗所书 腓立比书 歌罗西书 帖撒罗尼迦前书 帖撒罗尼迦后书 提摩太前书 提摩太后书 提多书 腓利门书 希伯来书 雅各书 彼得前书 彼得后书 约翰一书 约翰二书 约翰三书 犹大书 启示录'.split()
BK={norm(x):i+1 for L in(AB,FU) for i,x in enumerate(L)}
for i,x in enumerate(FU):
    s=norm(x)
    if s[-1] in'书记' and len(s)>2 and s[:-1] not in BK:BK[s[:-1]]=i+1
    if s.endswith('福音') and s[:-2] not in BK:BK[s[:-2]]=i+1
BK[norm('约参')]=64;BK[norm('启示录')]=66
alt=lambda L:'|'.join(sorted(map(re.escape,L),key=len,reverse=True))
N='[一二三四五六七八九十百〇零]+';VS=r'\d+(?:\s*[~\-－—,，、]\s*\d+)*'
P1=re.compile(f'({alt(norm(a) for a in AB+["约参"])})({N})\\s*({VS})')
P1n=re.compile(f'[;；,，、。]\\s*({N})\\s*({VS})')
M=f'(?:{N}|\\d+)'
P2=re.compile(f'({alt(k for k in BK if len(k)>1)})第?({M})[章篇](?:第?({M})(?:[至到~\\-]({M}))?节)?')
D={c:i for i,c in enumerate('零一二三四五六七八九')};D['〇']=0
def num(s):
    if s.isdigit():return int(s)
    if not re.search('[十百]',s):return int(''.join(str(D[c]) for c in s))
    t=0;c=0
    for x in s:
        if x=='百':t+=(c or 1)*100;c=0
        elif x=='十':t+=(c or 1)*10;c=0
        else:c=D[x]
    return t+c
def vlist(s):
    r=set()
    for part in re.split('[,，、]',s):
        a=[int(x) for x in re.findall(r'\d+',part)]
        if len(a)>1 and a[0]<a[-1]<=176:r|=set(range(a[0],a[-1]+1))
        else:r|=set(a)
    return {v for v in r if 0<v<=176}
def refs(t):
    r=set()
    for m in P1.finditer(t):
        b=BK[m[1]];c=num(m[2]);vs=m[3]
        while 1:
            if 0<c<=150:r|={(b,c,v) for v in vlist(vs)}
            m2=P1n.match(t,m.end())
            if not m2:break
            m=m2;c=num(m[1]);vs=m[2]
    for m in P2.finditer(t):
        b=BK[m[1]];c=num(m[2])
        if not 0<c<=150:continue
        if m[3]:
            a=num(m[3]);z=num(m[4]) if m[4] else a
            r|={(b,c,v) for v in(range(a,z+1) if a<=z<=176 else [a]) if 0<v<=176}
        else:r.add((b,c,0))
    return r
# ---------- 目錄 ----------
CJK='\u3400-\u9fff'
vols=[];seen=set();cnt=collections.Counter()
for a in soup(get(A.root)).find_all('a',href=True):
    h=U.unquote(a['href']);m=re.search('第([一二三])[辑輯]/',h)
    if not m or not re.search('目[录錄]\\.html?$',h):continue
    if h in seen:
        if show(a.get_text()):
            for v in vols:
                if v['u']==join(A.root,h):v['t']=show(a.get_text())
        continue
    seen.add(h);s=' 一二三'.index(m[1]);cnt[s]+=1
    t=show(a.get_text()) or show(re.sub('[-－ ]*目[录錄]\\.html?$','',h.split('/')[-1]))
    n=re.search(r'/第?(\d+)',h);vols.append(dict(s=s,n=int(n[1]) if n else cnt[s],t=t,u=join(A.root,h)))
if not vols:sys.exit('讀不到目錄，來源網站可能改版')
chaps=[];bad=[]
for vi,v in enumerate(vols):
    try:d=soup(get(v['u']))
    except Exception as e:bad.append([v['t'],str(e)]);continue
    base=U.unquote(v['u']);g='';got=set();start=len(chaps)
    items=d.find_all(['a','p'])
    for el in items:
        if el.name=='p':
            if not el.find('a') and not el.find('p'):
                t=show(el.get_text())
                if t and t not in('目錄','目录') and len(t)<40:g=t
            continue
        h=U.unquote((el.get('href') or '').split('#')[0]);t=show(el.get_text())
        if not re.search(r'\.html?$',h,re.I) or h.startswith(('../','http')) or h in got:continue
        t=t or show(re.sub(r'^\d+|\.html?$','',h));got.add(h)
        chaps.append([vi,t,g,h])
    print(f'{v["s"]}-{v["n"]:02} {v["t"]}：{len(chaps)-start} 篇',flush=True)
def dump(p,o):
    p=os.path.join(A.out,p);os.makedirs(os.path.dirname(p),exist_ok=True)
    json.dump(o,open(p,'w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
full=not A.catalog_only
heads=[];first=[];pid=0;idx=collections.defaultdict(list);ver=collections.defaultdict(list)
if full:
    for ci,(vi,t,g,h) in enumerate(chaps):
        first.append(pid);hs=[];heads.append(hs)
        if A.limit and ci>=A.limit:continue
        try:d=soup(get(join(vols[vi]['u'],h)))
        except Exception as e:bad.append([vols[vi]['t']+' '+t,str(e)]);continue
        L=lines(d.body or d)
        for k,(x,_) in enumerate(L[:14]):   # 去掉頁首導覽列
            if re.search('下一[篇章课]',x):L=L[k+1:];break
        nt=re.sub(r'\s','',norm(t));k0=pid
        for x,b in L:
            if re.sub(r'\s','',norm(x))==nt and pid==k0:continue
            if b and len(x)<46:hs.append([pid-k0,show(x)])
            z=norm(x);bg=set()
            for run in re.findall(f'[{CJK}]+|[A-Za-z0-9]+',z):
                if run.isascii():bg.add(run.lower())
                else:bg|={run[i:i+2] for i in range(len(run)-1)}
            for w in bg:idx[w].append(pid)
            for b_,c,vv in refs(z):ver[b_].append((c,vv,pid))
            pid+=1
        if ci%50==0:print(f'內文 {ci+1}/{len(chaps)}',flush=True)
    if len(bad)>max(5,len(chaps)*.1):sys.exit(f'失敗太多（{len(bad)}），不更新索引：{bad[:5]}')
    B36='0123456789abcdefghijklmnopqrstuvwxyz'
    def b36(n):
        s=''
        while 1:
            n,r=divmod(n,36);s=B36[r]+s
            if not n:return s
    def pack(L):
        o=[];p=0
        for x in L:o.append(b36(x-p));p=x
        return ' '.join(o)
    sh=[{} for _ in range(256)]
    for w,L in idx.items():sh[ord(w[0])%256][w]=pack(L)
    for i,o in enumerate(sh):dump(f'idx/{i}.json',o)
    for b in range(1,67):
        o=collections.defaultdict(list)
        for c,v_,p in ver[b]:o[f'{c}:{v_}'].append(p)
        dump(f'ver/{b}.json',{k:pack(sorted(set(L))) for k,L in o.items()})
    dump('heads.json',heads)
dump('catalog.json',dict(full=full,date=time.strftime('%Y-%m-%d'),vols=vols,chaps=chaps,first=first,paras=pid,bad=bad))
print(f'完成：{len(vols)} 冊、{len(chaps)} 篇、{pid} 段；讀取失敗 {len(bad)}')
for b in bad:print('  未收入',b)
