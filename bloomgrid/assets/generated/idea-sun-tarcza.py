# promieniowe przekształcenie słońca: tarcza większa względem całości, promienie krótsze; wynik wypełnia cały obraz
import sys,math
src=open(sys.argv[1],'rb').read();N=int((len(src)/4)**.5);M=int(sys.argv[3]);k=float(sys.argv[4]);disc=float(sys.argv[5])
A=[(i%N,i//N) for i in range(N*N) if src[i*4+3]>60];x0,x1=min(p[0] for p in A),max(p[0] for p in A);y0,y1=min(p[1] for p in A),max(p[1] for p in A)
cx,cy=(x0+x1)/2,(y0+y1)/2;R=max(x1-x0,y1-y0)/2+1.0
# k: promień tarczy po zmianie / całość; disc: przed zmianą
def g(x,y):
    x=min(max(x,0),N-1.001);y=min(max(y,0),N-1.001);i,j=int(x),int(y);u,v=x-i,y-j;o=[0,0,0,0]
    for a,b,w in((i,j,(1-u)*(1-v)),(i+1,j,u*(1-v)),(i,j+1,(1-u)*v),(i+1,j+1,u*v)):
        q=(b*N+a)*4;al=src[q+3]*w;o[3]+=al
        for c in range(3):o[c]+=src[q+c]*al
    return [o[c]/o[3] if o[3] else 0 for c in range(3)]+[o[3]]
out=bytearray();SS=3
for y in range(M):
    for x in range(M):
        acc=[0,0,0,0]
        for sy in range(SS):
            for sx in range(SS):
                X=((x+(sx+.5)/SS)/M*2-1);Y=((y+(sy+.5)/SS)/M*2-1);r=math.hypot(X,Y)
                r2=r*disc/k if r<=k else disc+(r-k)*(1-disc)/(1-k)
                f=(r2/r if r else 1)*R
                p=g(cx+X*f,cy+Y*f) if r<1.03 else [0,0,0,0];acc[3]+=p[3]
                for c in range(3):acc[c]+=p[c]*p[3]
        out+=bytes([min(255,round(acc[c]/acc[3])) if acc[3] else 0 for c in range(3)]+[min(255,round(acc[3]/SS/SS))])
open(sys.argv[2],'wb').write(out)
