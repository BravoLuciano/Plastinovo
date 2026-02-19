# -*- coding: utf-8 -*-
"""Exporta a primeira página do PDF do logo para PNG em assets/logo-oficial.png"""
import os
import sys

try:
    import fitz  # PyMuPDF
except ImportError:
    print("Instalando PyMuPDF...")
    os.system('"{}" -m pip install pymupdf -q'.format(sys.executable))
    import fitz

script_dir = os.path.dirname(os.path.abspath(__file__))
base_dir = os.path.dirname(script_dir)
assets_dir = os.path.join(script_dir, "assets")
pdf_path = os.path.join(base_dir, "logo oficial PLASTINOVO.pdf")
out_path = os.path.join(assets_dir, "logo-oficial.png")

if not os.path.isfile(pdf_path):
    user = os.path.expanduser("~")
    pdf_path = os.path.join(user, "OneDrive", "Área de Trabalho", "Plastinovo", "logo oficial PLASTINOVO.pdf")

if not os.path.isfile(pdf_path):
    print("PDF nao encontrado. Coloque 'logo oficial PLASTINOVO.pdf' na pasta Plastinovo.")
    sys.exit(1)

os.makedirs(assets_dir, exist_ok=True)
doc = fitz.open(pdf_path)
page = doc[0]
pix = page.get_pixmap(dpi=200, alpha=False)
pix.save(out_path)
doc.close()
print("Logo salvo em:", out_path)
