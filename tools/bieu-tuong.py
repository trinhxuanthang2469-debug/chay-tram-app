# Dựng biểu tượng và màn chờ từ logo 1024.
from PIL import Image, ImageDraw
import glob, sys
L = Image.open('store/logo-1024.png').convert('RGB'); K = Image.open('store/khien.png').convert('RGBA'); R = 'android/app/src/main/res'; NEN = L.getpixel((8, 8)); NEN2 = (15, 76, 92)
for d, n in {'mdpi': 48, 'hdpi': 72, 'xhdpi': 96, 'xxhdpi': 144, 'xxxhdpi': 192}.items():
    s = L.resize((n * 4, n * 4), Image.LANCZOS)
    for ten, r in (('ic_launcher', .22), ('ic_launcher_round', .5)):
        m = Image.new('L', (n * 4, n * 4)); ImageDraw.Draw(m).rounded_rectangle((0, 0, n * 4 - 1, n * 4 - 1), r * n * 4, fill=255)
        o = s.convert('RGBA'); o.putalpha(m); o.resize((n, n), Image.LANCZOS).save(f'{R}/mipmap-{d}/{ten}.png')
    f = n * 108 // 48; h = int(f * .50); w = h * K.width // K.height; o = Image.new('RGBA', (f, f)); o.alpha_composite(K.resize((w, h), Image.LANCZOS), ((f - w) // 2, (f - h) // 2)); o.save(f'{R}/mipmap-{d}/ic_launcher_foreground.png')
def cho(w, h):
    k = int(min(w, h) * .3); o = Image.new('RGB', (w, h), NEN2); s = L.resize((k, k), Image.LANCZOS); m = Image.new('L', (k * 2, k * 2)); ImageDraw.Draw(m).rounded_rectangle((0, 0, k * 2 - 1, k * 2 - 1), k * .46, fill=255); o.paste(s, ((w - k) // 2, (h - k) // 2), m.resize((k, k), Image.LANCZOS)); return o
for f in glob.glob(R + '/drawable*/splash.png'): w, h = Image.open(f).size; cho(w, h).save(f, optimize=True)
for f in glob.glob('ios/App/App/Assets.xcassets/Splash.imageset/*.png'): cho(2732, 2732).resize((1366, 1366)).save(f, optimize=True)
L.save('ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png'); L.resize((512, 512), Image.LANCZOS).save('store/bieu-tuong-512.png')
hexa = '#%02X%02X%02X' % NEN2
open(R + '/values/ic_launcher_background.xml', 'w').write(f'<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#FFFFFF</color>\n    <color name="nen_cho">{hexa}</color>\n</resources>\n'); print(NEN, 'ok')
