import sys,glob
from PIL import Image
st=sys.argv[1];fs=sorted(glob.glob(f'shots/{st}_*.jpg'));ims=[Image.open(f).resize((640,360)) for f in fs]
rows=(len(ims)+2)//3;g=Image.new('RGB',(1920,360*rows))
for i,im in enumerate(ims):g.paste(im,((i%3)*640,(i//3)*360))
g.save(f'grid_{st}.jpg',quality=85)
