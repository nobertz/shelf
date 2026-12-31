import re,json,collections
from kt import *
VOW='aeiouAIOWYæɑɔəɛɜɪʊʌᵻᵊɐɚ'
def conv(p):
    p=p.replace(' ','')
    p=re.sub('ᵊl(?=$|[^aeiouAIOWYæɑɔəɛɜɪʊʌᵻ])','əl',p).replace('ᵊ','ə')
    # length marks the way espeak writes them
    p=re.sub('ɜɹ','ɜː',p) ; p=re.sub('əɹ(?!['+VOW+'ˈˌ])','ɚ',p)
    out='' ; stress=False
    for i,c in enumerate(p):
        if c in 'ˈˌ': stress=True; out+=c; continue
        n=p[i+1:i+2]
        if c=='i': out+='iː' if stress else 'i'
        elif c=='u': out+='uː'
        elif c=='ɑ': out+='ɑː'
        elif c=='ɔ': out+='oː' if n=='ɹ' else 'ɔː'
        else: out+={'A':'eɪ','I':'aɪ','O':'oʊ','W':'aʊ','Y':'ɔɪ','ʤ':'dʒ','ʧ':'tʃ','T':'ɾ'}.get(c,c)
        if c in VOW: stress=False
    return out.replace('oːɹ','oːɹ')
L={}
for l in open('kokoro-multi-lang-v1_0/lexicon-us-en.txt',encoding='utf8'):
    w,_,p=l.rstrip('\n').partition(' '); L[w]=conv(p)
if __name__=='__main__':
    F=[(w.replace('’',"'"),c) for w,c in json.load(open('freq.json'))]; tot=sum(c for _,c in F)
    miss=[(w,c) for w,c in F if w not in L]; print('covered',1-sum(c for _,c in miss)/tot,'types missing',len(miss),[w for w,_ in miss[:150]])
    W=[(w,c) for w,c in F[:9000] if w in L]; E=B.phonemize([w for w,_ in W],strip=True)
    diff=collections.Counter(); same=0; sw=0; ex=[]
    import difflib
    for (w,c),e in zip(W,E):
        a=L[w]
        if a==e: same+=1; sw+=c
        else:
            for op,i,j,k,l in difflib.SequenceMatcher(None,a,e,False).get_opcodes():
                if op!='equal': diff[(a[i:j],e[k:l])]+=1
            ex.append((w,a,e))
    print('same',same/len(W),sw/sum(c for _,c in W)); print(diff.most_common(45)); print(ex[:70])
