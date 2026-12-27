"""Best straight cuts of a round pizza: most slices for n cuts, with the smallest slice as big as possible. Checks 1 + n(n+1)/2."""
import numpy as np,json
from shapely.geometry import Point,LineString
from shapely.ops import unary_union,polygonize
D=Point(0,0).buffer(1,64);rng=np.random.default_rng(2)
def pcs(ls):
    L=[D.exterior]
    for a,d in ls:c,s=np.cos(a),np.sin(a);L.append(LineString([(d*c-3*s,d*s+3*c),(d*c+3*s,d*s-3*c)]))
    return [g.area for g in polygonize(unary_union(L)) if D.contains(g.representative_point())]
o={}
for n in(2,3,4,5):
    B=(0,0)
    for r in range(40):
        l=np.c_[rng.uniform(0,np.pi,n),rng.uniform(-.5,.5,n)];f=lambda l:(lambda a:(len(a),min(a)))(pcs(l));s=f(l);g=.25
        for k in range(350):
            m=l+rng.normal(size=l.shape)*g;z=f(m)
            if z>=s:l,s=m,z
            else:g*=.985
        if s>B:B,BL=s,l
    print(n,'cuts',B,'formula',1+n*(n+1)//2);o[n]=BL.round(4).tolist()
print(o);json.dump(o,open('d1227-pizza/cuts.json','w'))
