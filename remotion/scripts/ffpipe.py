# Frame I/O through Remotion's stripped ffmpeg (no rawvideo muxer, no scale/hstack filters): PNG over image2pipe.
import io, subprocess
import numpy as np
from PIL import Image
END = b"IEND\xaeB`\x82"

def frames(path):
    """Yield every frame of a video as an RGB uint8 array."""
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-i", path, "-f", "image2pipe", "-c:v", "png", "-compression_level", "0", "-"], stdout=subprocess.PIPE)
    buf = b""
    while True:
        chunk = p.stdout.read(1 << 20)
        if not chunk: break
        buf += chunk
        while True:
            i = buf.find(END)
            if i < 0: break
            png, buf = buf[:i + 8], buf[i + 8:]
            yield np.array(Image.open(io.BytesIO(png)).convert("RGB"))
    p.wait()

def writer(out, audio=None, fps=30):
    """Return (write(frame), close()) that encodes frames to h264 (+ audio stream 0 of `audio`)."""
    cmd = ["ffmpeg", "-v", "error", "-y", "-f", "image2pipe", "-c:v", "png", "-r", str(fps), "-i", "-"]
    if audio: cmd += ["-i", audio, "-map", "0:v:0", "-map", "1:a:0", "-c:a", "aac", "-b:a", "192k", "-shortest"]
    cmd += ["-c:v", "libx264", "-crf", "18", "-pix_fmt", "yuv420p", out]
    p = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    def write(fr):
        b = io.BytesIO(); Image.fromarray(fr).save(b, "PNG", compress_level=1); p.stdin.write(b.getvalue())
    def close():
        p.stdin.close(); p.wait()
    return write, close
