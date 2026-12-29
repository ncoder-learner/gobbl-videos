# finds a collision free way to slide the two linked bagel halves apart. Writes path.json
import numpy as np,json
from scipy.optimize import minimize
from scipy.spatial.transform import Rotation as Ro
R,r=1.0,.42
rng=np.random.default_rng(0);P=rng.uniform(-1.45,1.45,(260000,3))
def sd(P,h):
    x,y,z=P.T;th=np.arctan2(y,x);q=np.hypot(x,y)-R;d=np.hypot(q,z);n=-np.sin(th)*q+np.cos(th)*z
    return np.minimum(r-d,n if h==0 else -n)
A=P[sd(P,0)>.004]
def f(v,d):
    M=Ro.from_rotvec(v[2:5]).apply(A)+np.array([v[0],-d,v[1]]);return np.maximum(0,sd(M,1)-.004).mean()*1e3
v=np.zeros(5);out=[[0]*6]
for d in np.arange(.06,1.21,.06):
    best=None
    for s in range(4):
        q=minimize(f,v+rng.normal(size=5)*.05*s,args=(d,),method='Nelder-Mead',options=dict(maxiter=260,initial_simplex=np.vstack([v]+[v+e*.08 for e in np.eye(5)])))
        c=q.fun+.02*np.abs(q.x-v).sum()
        if best is None or c<best[0]:best=(c,q.x,q.fun)
    v=best[1];M=Ro.from_rotvec(v[2:5]).apply(A)+np.array([v[0],-d,v[1]]);print(round(d,2),np.round(v,2),'overlap',round((sd(M,1)>.01).mean()*100,2),'%');out.append([round(float(d),3)]+[round(float(x),4) for x in v])
json.dump(out,open('d1229-bagel/path.json','w'))
