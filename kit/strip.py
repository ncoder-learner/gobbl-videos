"""strip.py DIR [cols] [width]  puts all stills of DIR side by side in DIR/still.jpg"""
import sys,glob,cv2,numpy as np
D=sys.argv[1];c=int(sys.argv[2]) if len(sys.argv)>2 else 3;w=int(sys.argv[3]) if len(sys.argv)>3 else 480
I=[cv2.resize(cv2.imread(f),(w,w*16//9),interpolation=cv2.INTER_AREA) for f in sorted(glob.glob(D+'/s[0-9][0-9].jpg'))];I+=[np.zeros_like(I[0])]*((-len(I))%c)
cv2.imwrite(D+'/still.jpg',np.vstack([np.hstack(I[i:i+c]) for i in range(0,len(I),c)]))
