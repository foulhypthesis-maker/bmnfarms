"""Builds site/assets/data.js (photo + video manifest) for the site. Run from repo root."""
import glob, json, os, subprocess
from PIL import Image

# Photos left out of the public site (soil close-ups, house/bike shots, etc.)
SKIP = {'2026-07-13-farm-02', '2026-07-13-farm-01', '2026-08-14-planting-12', '2026-11-24-planting-03', '2026-11-24-planting-01', '2026-07-08-landprep-07', '2026-09-08-farm-01', '2026-10-31-farm-03', '2026-08-14-planting-11', '2026-08-18-farm-01', '2026-09-07-farm-01', '2026-07-21-farm-01'}
TUNNEL = {'2026-12-28-board-01', '2026-12-30-farm-01', '2026-07-16-farm-01', '2026-09-08-planting-07', '2026-07-08-landprep-06', '2026-12-08-construction-03', '2026-12-09-construction-01', '2026-07-08-landprep-05', '2026-11-02-planting-01', '2026-07-08-landprep-03', '2026-08-15-planting-15', '2026-08-29-farm-01', '2026-07-22-planting-02', '2026-08-14-planting-02', '2026-09-08-planting-04', '2026-12-08-construction-04', '2026-10-27-farm-01', '2026-08-14-planting-14', '2026-07-22-planting-01', '2026-08-14-planting-04', '2026-09-08-planting-10', '2026-10-30-planting-03', '2026-12-08-construction-01', '2026-12-07-construction-01', '2026-08-20-boundary-03', '2026-08-22-farm-01', '2026-12-08-farm-01', '2026-08-20-boundary-02', '2026-09-22-planting-01', '2026-08-14-planting-10', '2026-07-25-farm-01', '2026-08-15-planting-03', '2026-07-21-planting-07', '2026-08-15-planting-01', '2026-08-15-planting-11', '2026-10-31-farm-01', '2026-07-21-planting-11', '2026-08-15-planting-09', '2026-10-30-planting-02', '2026-10-31-farm-02', '2026-09-08-planting-03', '2026-11-05-planting-01', '2026-07-25-farm-03', '2026-08-14-planting-13', '2026-10-30-planting-04', '2026-08-15-planting-08', '2026-11-11-camera-01', '2026-07-21-planting-05', '2026-07-21-planting-09', '2026-07-08-landprep-01', '2026-07-21-planting-02'}
photos=[]
for p in sorted(glob.glob('site/assets/img/*.jpg')):
    n=os.path.basename(p)[:-4]
    if n in SKIP: continue
    w,h=Image.open(p).size
    d=n[:10]; c=n[11:].rsplit('-',1)[0]
    photos.append(dict(n=n,w=w,h=h,d=d,c=c,t=int(n in TUNNEL)))
videos=[]
for p in sorted(glob.glob('site/assets/video/*.mp4')):
    n=os.path.basename(p)[:-4]
    j=json.loads(subprocess.check_output(['ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=width,height:format=duration','-of','json',p]))
    s=j['streams'][0]
    videos.append(dict(n=n,d=n[:10],w=s['width'],h=s['height'],t=round(float(j['format']['duration'])),mb=round(os.path.getsize(p)/1e6,1)))
open('site/assets/data.js','w').write('window.PHOTOS='+json.dumps(photos,separators=(',',':'))+';\nwindow.VIDEOS='+json.dumps(videos,separators=(',',':'))+';\n')
print(len(photos),'photos',len(videos),'videos')
