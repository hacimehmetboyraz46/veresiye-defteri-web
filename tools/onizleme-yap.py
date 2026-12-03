#!/usr/bin/env python3
"""Önizleme sürümünü üretir: index.html içindeki Firebase/giriş bölümünü
(VERI:BASLA ... VERI:BITIS) deneme verisiyle değiştirir.
Kullanım: python3 tools/onizleme-yap.py CIKIS.html"""
import re, sys, pathlib
kok = pathlib.Path(__file__).resolve().parent.parent
html = (kok / 'index.html').read_text(encoding='utf8')
veri = (kok / 'tools' / 'onizleme-veri.js').read_text(encoding='utf8')
yeni, n = re.subn(r'<!--VERI:BASLA.*?<!--VERI:BITIS-->', lambda m: '<script>\n' + veri + '</script>', html, flags=re.S)
assert n == 1, 'VERI bölümü bulunamadı'
yeni = yeni.replace('<title>Veresiye Defteri</title>', '<title>Veresiye Defteri Önizleme</title>')
pathlib.Path(sys.argv[1]).write_text(yeni, encoding='utf8')
print('yazıldı:', sys.argv[1])
