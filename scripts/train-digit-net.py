"""Train the 64-32-10 digit net used by the homepage pad. Data: UCI digits (as shipped with scikit-learn).

Run from the repo root, then move the output over src/lib/digit-net.json:
    uv run --no-project --with scikit-learn python scripts/train-digit-net.py
"""
import base64, json, sys, numpy as np
from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split
from scipy.ndimage import affine_transform, zoom, binary_dilation
rng=np.random.default_rng(7)
d=load_digits(); X=d.images/16.0; y=d.target
Xtr,Xte,ytr,yte=train_test_split(X,y,test_size=0.2,random_state=7,stratify=y)
def glyph(img,t=0.45): return zoom(img,2,order=1,mode="nearest",grid_mode=True)>t      # 16x16 on/off, like the pad
def features(g):
    """Same as features() in src/lib/digit-net.ts: crop to ink, scale the long side to 16, centre, pool 2x2."""
    ys,xs=np.nonzero(g)
    if len(ys)==0: return np.zeros(64)
    y0,x0=ys.min(),xs.min(); h,w=ys.max()-y0+1,xs.max()-x0+1; s=max(h,w)/16
    oy,ox=(16-h/s)/2,(16-w/s)/2
    c=(np.arange(32)+.5)/2                                              # 32x32 nearest samples, pooled 4x4
    sy=np.floor((c-oy)*s).astype(int); sx=np.floor((c-ox)*s).astype(int)
    my=(sy>=0)&(sy<h); mx=(sx>=0)&(sx<w)
    out=np.zeros((32,32)); out[np.ix_(my,mx)]=g[np.ix_(sy[my]+y0,sx[mx]+x0)]
    return out.reshape(8,4,8,4).mean((1,3)).ravel()
def augment(img):
    a=rng.normal(0,.13); sh=rng.normal(0,.12); s=rng.uniform(.95,1.7,2)*1.0; s[1]=s[0]*rng.uniform(.85,1.2)
    M=np.array([[np.cos(a),-np.sin(a)],[np.sin(a),np.cos(a)]])@np.array([[1,0],[sh,1]])@np.diag(s)
    big=zoom(img,2,order=1,mode="nearest",grid_mode=True); c=np.array([7.5,7.5]); off=c-M@c+rng.uniform(-1.5,1.5,2)
    g=affine_transform(big,M,offset=off,order=1)>rng.uniform(.25,.6)
    if rng.random()<.35: g=binary_dilation(g,structure=np.ones((2,1)) if rng.random()<.5 else np.ones((1,2)))
    return g
K=30
F=np.concatenate([[features(glyph(i)) for i in Xtr]]+[[features(augment(i)) for i in Xtr] for _ in range(K)]); Y=np.tile(ytr,K+1)
Fte=np.array([features(glyph(i)) for i in Xte]); Fau=np.array([features(augment(i)) for i in Xte for _ in range(5)]); Yau=np.repeat(yte,5)
H=int(sys.argv[1]) if len(sys.argv)>1 else 32
W=[rng.normal(0,.15,(64,H)),np.zeros(H),rng.normal(0,.15,(H,10)),np.zeros(10)]
m=[np.zeros_like(w) for w in W]; v=[np.zeros_like(w) for w in W]; t=0
def fwd(F,W): h=np.maximum(0,F@W[0]+W[1]); return h,h@W[2]+W[3]
E=24
for e in range(E):
    p=rng.permutation(len(F)); lr=3e-3*.5*(1+np.cos(np.pi*e/E))+1e-5
    for i in range(0,len(F),128):
        b=p[i:i+128]; h,z=fwd(F[b],W); q=np.exp(z-z.max(1,keepdims=True)); q/=q.sum(1,keepdims=True); q[np.arange(len(b)),Y[b]]-=1; q/=len(b)
        gh=(q@W[2].T)*(h>0); G=[F[b].T@gh+1e-5*W[0],gh.sum(0),h.T@q+1e-5*W[2],q.sum(0)]; t+=1
        for k in range(4):
            m[k]=.9*m[k]+.1*G[k]; v[k]=.999*v[k]+.001*G[k]**2; W[k]-=lr*(m[k]/(1-.9**t))/(np.sqrt(v[k]/(1-.999**t))+1e-8)
acc=lambda F,Y,W:(fwd(F,W)[1].argmax(1)==Y).mean()
q=[];Wq=[]
for w in W:
    s=np.abs(w).max()/127; i=np.round(w/s).astype(np.int8); q.append({"scale":float(f"{s:.6g}"),"data":base64.b64encode(i.tobytes()).decode()}); Wq.append(i*float(f"{s:.6g}"))
n=sum(w.size for w in W); correct=int((fwd(Fte,Wq)[1].argmax(1)==yte).sum())
print("params",n,"float test",acc(Fte,yte,W),"int8 test",correct,len(yte),correct/len(yte),"int8 warped test",acc(Fau,Yau,Wq))
idx=[i for c in range(10) for i in np.nonzero(yte==c)[0][:2]]
hexrows=lambda g:"".join(f"{int(''.join('1' if c else '0' for c in r),2):04x}" for r in g)
json.dump({"hidden":H,"params":n,"test":{"correct":correct,"total":len(yte)},"layers":q,"samples":[{"label":int(yte[i]),"rows":hexrows(glyph(Xte[i]))} for i in idx]},open("digit-net.json","w"),indent=1)
