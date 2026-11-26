cd "$(dirname "$0")/.."; F=../renders/sketch008/sketch008-${1:-v1}-final.mp4; C=../renders/sketch008/check; rm -rf $C; mkdir -p $C
npx remotion ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,duration -of csv=p=0 $F
npx remotion ffmpeg -v error -y -i $F -vn -ac 1 -ar 16000 $C/a.wav
for t in 0.8 3.0 6.6 7.3 10.5 12.2 14.6 15.6 16.4 17.6 19.6 20.3 21.4 22.5 23.6 25.6; do npx remotion ffmpeg -v error -y -ss $t -i $F -frames:v 1 -vf scale=432:-1 $C/q$t.png; done
python3 -c "
import glob;from PIL import Image
fs=sorted(glob.glob('$C/q*.png'),key=lambda s:float(s.split('/q')[-1][:-4]));w,h=300,533;s=Image.new('RGB',(8*w,2*h))
for i,f in enumerate(fs): s.paste(Image.open(f).convert('RGB').resize((w,h)),((i%8)*w,(i//8)*h))
s.save('$C/final.png')"
source ../voice/env.sh
$PY -c "
from faster_whisper import WhisperModel
m=WhisperModel('medium.en',device='cpu',compute_type='int8',cpu_threads=8)
for g in m.transcribe('$C/a.wav',language='en',beam_size=5,condition_on_previous_text=False)[0]: print(round(g.start,1),round(g.end,1),g.text)"
