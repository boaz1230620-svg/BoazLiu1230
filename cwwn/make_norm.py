# 產生繁簡對照（只需執行一次）
import opencc,os,json
p=os.path.join(os.path.dirname(opencc.__file__),'dictionary','TSCharacters.txt')
m={}
for l in open(p,encoding='utf8'):
    a=l.rstrip('\n').split('\t')
    if len(a)==2:
        b=a[1].split(' ')[0]
        if len(a[0])==1 and len(b)==1 and ord(a[0])<65536 and ord(b)<65536 and a[0]!=b: m[a[0]]=b
m.update({'着':'著','喫':'吃','豫':'预','裏':'里','裡':'里','祢':'你','袮':'你','畫':'画','隻':'只','～':'~','〜':'~'})
for k,v in list(m.items()):
    if v in m and m[v]!=k: m[k]=m[v]
json.dump([''.join(m),''.join(m.values())],open('data/norm.json','w',encoding='utf8'),ensure_ascii=False)
print(len(m))
