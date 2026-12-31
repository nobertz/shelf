import re,json,random,gzip,collections,math
from lex import conv
raw={}
for l in open('kokoro-multi-lang-v1_0/lexicon-us-en.txt',encoding='utf8'):
    w,_,p=l.rstrip('\n').partition(' '); raw.setdefault(w,p)
def fix(w,p):
    p=conv(p).replace('oːɹ','ɔːɹ'); p=re.sub('ɔːɹɹ','ɔːɹ',p)
    p=re.sub('ɔː(?=[ŋfsθɡ])','ɔ',p); p=re.sub('^ə(?!l$)','ɐ' if w[0]=='a' else 'ɪ' if w[0]=='e' else 'ə',p); p=re.sub('^(b|d|ɹ|pɹ)ə(?=[^ɹlnmˈˌ]?[ˈˌ])',lambda m:m[1]+'ᵻ',p) if re.match('be|de|re|pre',w) else p
    return p
L={w:fix(w,p) for w,p in raw.items() if re.fullmatch(r"[a-z][a-z']*",w) and p}
import unicodedata
g=json.load(open('us_gold.json')); n0=len(L)
for w,p in g.items():
    if w[0].isupper() and not w.isupper() and isinstance(p,(str,dict)):
        p=p if isinstance(p,str) else p.get('DEFAULT'); k=w.lower()
        if p and re.fullmatch("[a-z]+",k) and k not in L: L[k]=fix(k,p)
VV=dict(AA='ɑː',AE='æ',AH='ʌ',AO='ɔː',AW='aʊ',AY='aɪ',EH='ɛ',ER='ɜː',EY='eɪ',IH='ɪ',IY='iː',OW='oʊ',OY='ɔɪ',UH='ʊ',UW='uː'); CC=dict(B='b',CH='tʃ',D='d',DH='ð',F='f',G='ɡ',HH='h',JH='dʒ',K='k',L='l',M='m',N='n',NG='ŋ',P='p',R='ɹ',S='s',SH='ʃ',T='t',TH='θ',V='v',W='w',Y='j',Z='z',ZH='ʒ')
def cmu(ps):
    o='';
    for i,x in enumerate(ps):
        if x[-1].isdigit():
            b,st=x[:-1],x[-1]; v=VV[b]
            if st=='0': v={'AH':'ə','ER':'ɚ','IY':'i','UW':'u'}.get(b,v)
            o+={'0':'','1':'ˈ','2':'ˌ'}[st]+v
        else: o+='ɾ' if x=='T' and 0<i<len(ps)-1 and ps[i-1][-1].isdigit() and ps[i+1][-1]=='0' else CC[x]
    return re.sub('ɔː(?=[ŋfsθɡ])','ɔ',o)
for l in open('cmudict.dict',encoding='utf8'):
    w,*ps=l.split('#')[0].split()
    if re.fullmatch('[a-z]+',w) and w not in L and len(w)>1 and (len(w)<4 or not w.endswith('s') or w[:-1] not in L): 
        if re.search('[aeiouy]',w): L[w]=cmu(ps)
print('dictionary',n0,len(L)); U=re.compile('[ˈˌ]?(?:eɪ|aɪ|oʊ|aʊ|ɔɪ|iː|uː|ɑː|ɔː|ɜː|[iuɑɔæɛɪʊʌəɐɚᵻ])|tʃ|dʒ|.')
D=[(w,U.findall(p)) for w,p in L.items() if len(w)>1 and "'" not in w and len(U.findall(p))<=len(w)*2]
random.seed(3); random.shuffle(D); test=D[:4000]; tr=D[4000:]
# align letters to 0..2 units
P=collections.defaultdict(lambda:collections.defaultdict(lambda:1e-4))
def cost(c,s): return -math.log(P[c][s]/ (T.get(c,0)+1) + 1e-9)
T={}; bare=lambda u:u.lstrip('ˈˌ')
def align(w,u):
    n,m=len(w),len(u); INF=1e18; f=[[INF]*(m+1) for _ in range(n+1)]; bk=[[0]*(m+1) for _ in range(n+1)]; f[0][0]=0
    for i in range(n):
        for j in range(max(0,m-2*(n-i)),min(m,2*i)+1):
            if f[i][j]>=INF: continue
            for k in (0,1,2):
                if j+k<=m:
                    c=f[i][j]+cost(w[i],' '.join(map(bare,u[j:j+k])))+(2.2 if k==2 else 0 if k else .15 if w[i] not in 'aeiouy' or i==n-1 or i and w[i-1] in 'aeiouy' or w[i+1] in 'aeiouy' or w[i:] in('es','ed') else 3)
                    if c<f[i+1][j+k]: f[i+1][j+k]=c; bk[i+1][j+k]=k
    if f[n][m]>=INF: return None
    r=[];j=m
    for i in range(n,0,-1): k=bk[i][j]; r.append(u[j-k:j]); j-=k
    return r[::-1]
# seed: same position
for w,u in tr[:40000]:
    for i,c in enumerate(w):
        j=round(i*len(u)/len(w)); 
        for q in(j-1,j,j+1):
            if 0<=q<len(u): P[c][bare(u[q])]+=1
T={c:sum(P[c].values()) for c in P}
sub=tr[:45000]
for it in range(5):
    N=collections.defaultdict(lambda:collections.defaultdict(lambda:1e-4)); 
    for w,u in sub:
        a=align(w,u)
        if a:
            for c,s in zip(w,a): N[c][' '.join(map(bare,s))]+=1
    P=N; T={c:sum(P[c].values()) for c in P}
CT=[(0,0),(0,1),(1,1),(1,2),(2,2),(2,3),(3,3),(3,4),(4,4),(5,5)]
G=[collections.defaultdict(collections.Counter) for _ in CT]
for w,u in tr:
    a=align(w,u)
    if not a: continue
    s='#####'+w+'#####'
    for i in range(len(w)):
        o=''.join(a[i]); k=i+5
        for g,(l,r) in zip(G,CT): g[s[k-l:k]+'|'+s[k:k+r+1]][o]+=1
R={}
def look(s,k,upto):
    for q in range(upto,-1,-1):
        l,r=CT[q]; v=R.get(s[k-l:k]+'|'+s[k:k+r+1])
        if v is not None: return v
    return ''
for q,(g,(l,r)) in enumerate(zip(G,CT)):
    new={}
    for c,cnt in g.items():
        b,n=cnt.most_common(1)[0]; tot=sum(cnt.values())
        if q and (n<(3 if q<6 else 2) or n/tot<.55): continue
        if q:
            a,z=c.split('|'); s='#'*5+a+z+'#'*5; k=5+len(a); pr=''
            for qq in range(q-1,-1,-1):
                ll,rr=CT[qq]
                if ll<=len(a) and rr+1<=len(z):
                    v=R.get(a[len(a)-ll:]+'|'+z[:rr+1])
                    if v is not None: pr=v;break
            if pr==b: continue
        new[c]=b
    R.update(new)
SC=[(0,0),(0,1),(1,1),(0,2),(1,2)]; SR={}; SG=[collections.defaultdict(collections.Counter) for _ in SC]
for w,u in tr:
    a=align(w,u)
    if not a: continue
    s='#####'+w+'#####'
    for i in range(len(w)):
        o=''.join(a[i])
        if 'ˈ' in o:
            for g_,(l,r) in zip(SG,SC): g_[s[i+5-l:i+5]+'|'+s[i+5:i+6+r]][o]+=1
for q,g_ in enumerate(SG):
    for c,cnt in g_.items():
        b_,n_=cnt.most_common(1)[0]
        if q and n_<4: continue
        SR['~'+c]=b_
def slook(s,k):
    for l,r in SC[::-1]:
        v=SR.get('~'+s[k-l:k]+'|'+s[k:k+r+1])
        if v is not None: return v
    return None
def say(w):
    s='#####'+w+'#####'; O=[look(s,i+5,len(CT)-1) for i in range(len(w))]
    if not any('ˈ' in o for o in O):
        v=[i for i,o in enumerate(O) if re.search('[aeiouɑɔæɛɪʊʌɜəɐɚᵻ]',o)]
        if not v: v=[i for i,c in enumerate(w) if c in 'aeiouy'][:1]
        if v:
            k=v[-2] if len(v)>1 and w[-1] in 'aoi' else v[-3] if len(v)>2 else v[0]; x=slook(s,k+5)
            if x: O[k]=x
    o=''.join(O); i=o.find('ˈ')
    return o[:i+1]+o[i+1:].replace('ˈ','') if i>=0 else o
def say_old(w):
    s='#####'+w+'#####'; o=''.join(look(s,i+5,len(CT)-1) for i in range(len(w)))
    # one main stress
    i=o.find('ˈ')
    if i<0:
        i=o.find('ˌ')
        if i>=0: o=o[:i]+'ˈ'+o[i+1:]
        else: o=re.sub('(eɪ|aɪ|oʊ|aʊ|ɔɪ|[iuɑɔæɛɪʊʌɜəɐɚᵻ])',r'ˈ\1',o,count=1)
    else: o=o[:i+1]+o[i+1:].replace('ˈ','')
    return o
b=lambda p:re.sub('[ˈˌ]','',p).replace('ᵻ','ɪ').replace('ɐ','ə'); ok=sum(say(w)==''.join(u) for w,u in test); ok2=sum(b(say(w))==b(''.join(u)) for w,u in test)
print('rules',len(R),'exact',ok/len(test),'sounds right',ok2/len(test)); print([(w,say(w)) for w in 'porfiry konstantin razumihin sviazhsky moncharmin durbeyfield bagheera ganimard kercadiou smerdyakov valjean raskolnikov dumbledore hogwarts katniss marius villefort passepartout cthulhu nyarlathotep hermione gandalf heathcliff'.split()])
txt='\n'.join(f'{w}\t{p}' for w,p in sorted(L.items())); R.update(SR); print('stress rules',len(SR)); rl='\n'.join(f'{k}\t{v}' for k,v in R.items())
gz=gzip.compress((txt+'\n\n'+rl).encode(),9,mtime=0); open('vo/words.gz','wb').write(gz); print('KB',len(gz)//1024)
