# -*- coding: utf-8 -*-
"""Chuyển NGUYÊN VĂN '01_CAM_NANG_KIEN_THUC_MANG_MAY_TINH.docx' -> data/handbook.js (+ data/json/handbook.json)

Giữ nguyên: tiêu đề (Heading 1/2/3), đoạn văn (in đậm), danh sách, 34 bảng, khung "GHI NHỚ" / "GIÁO TRÌNH GHI SAI/NHẦM",
khối sơ đồ / thuật toán (Courier New). Bỏ qua: trang bìa, mục lục tự sinh, ngắt trang.
Chạy:  python tools/parse_handbook.py [đường_dẫn_docx]   (cần: pip install python-docx)
Kiểm tra đủ chữ so với file Word:  python tools/parse_handbook.py --verify
"""
import docx, json, os, re, sys
from html import escape, unescape
from docx.oxml.ns import qn
from docx.text.paragraph import Paragraph
from docx.table import Table

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC_DEFAULT = os.path.join(ROOT, 'nguon', '01_CAM_NANG_KIEN_THUC_MANG_MAY_TINH.docx')
NAMES = {'intro': 'Lời nói đầu và cách sử dụng', 'c1': 'Nhập môn mạng máy tính', 'c2': 'Kiến trúc phân tầng OSI',
         'c3': 'Mạng cục bộ (LAN)', 'c4': 'Những vấn đề cơ bản trên mạng', 'c5': 'Mạng Internet và họ giao thức TCP/IP'}
CALLOUT = {'F3E5F5': 'wrong', 'E8F0FE': 'note'}        # màu nền khung trong file Word

def runs_html(p):
    """Đoạn -> HTML an toàn: chỉ <b>, <i>; gộp các run cùng định dạng."""
    out, cur, flags = [], '', None
    def flush():
        nonlocal cur, flags
        if cur:
            t = escape(cur, quote=False)
            if flags and flags[0]: t = '<b>' + t + '</b>'
            if flags and flags[1]: t = '<i>' + t + '</i>'
            out.append(t)
        cur = ''
    for r in p.runs:
        if not r.text: continue
        f = (bool(r.bold), bool(r.italic))
        if f != flags: flush(); flags = f
        cur += r.text
    flush()
    return ''.join(out)

def is_mono(p):
    rs = [r for r in p.runs if r.text]
    return bool(rs) and all(r.font.name == 'Courier New' for r in rs)

def cell_html(cell):
    return '<br>'.join(h for h in (runs_html(p) for p in cell.paragraphs) if h)

def shade(cell):
    tcPr = cell._tc.tcPr
    sh = tcPr.find(qn('w:shd')) if tcPr is not None else None
    return sh.get(qn('w:fill')) if sh is not None else None

def parse(path):
    d = docx.Document(path)
    sections, cur, blocks = [], None, None
    hero, front = [], True
    lst, pre = None, None
    h2n = 0

    def close_groups():
        nonlocal lst, pre
        if lst is not None: blocks.append(dict(t='ul', i=lst)); lst = None
        if pre is not None: blocks.append(dict(t='pre', x='\n'.join(pre))); pre = None

    for el in d.element.body.iterchildren():
        if el.tag == qn('w:p'):
            p = Paragraph(el, d); st = p.style.name; txt = p.text
            if st == 'Heading 1':
                if blocks is not None: close_groups()
                front = False
                cur = dict(id=None, title=txt.strip(), blocks=[]); blocks = cur['blocks']; sections.append(cur)
                continue
            if front:
                t = txt.strip()
                if t and t != 'MỤC LỤC' and '\t' not in t and len(hero) < 5: hero.append(t)
                continue
            if st in ('Heading 2', 'Heading 3'):
                close_groups()
                blocks.append(dict(t='h2' if st == 'Heading 2' else 'h3', x=escape(txt.strip(), quote=False)))
                continue
            if is_mono(p):
                if lst is not None: blocks.append(dict(t='ul', i=lst)); lst = None
                if pre is None: pre = []
                pre.append(txt.rstrip('\n'))
                continue
            if pre is not None: blocks.append(dict(t='pre', x='\n'.join(pre))); pre = None
            h = runs_html(p)
            if not h.strip(): continue                      # đoạn trống / ngắt trang
            if p._p.pPr is not None and p._p.pPr.numPr is not None:
                if lst is None: lst = []
                lst.append(h)
            else:
                if lst is not None: blocks.append(dict(t='ul', i=lst)); lst = None
                blocks.append(dict(t='p', x=h))
        elif el.tag == qn('w:tbl') and not front:
            close_groups()
            t = Table(el, d)
            if len(t.rows) == 1 and len(t.columns) == 1:
                c = t.cell(0, 0)
                blocks.append(dict(t='call', k=CALLOUT.get(shade(c), 'note'), x=cell_html(c)))
            else:
                rows = [[cell_html(c) for c in r.cells] for r in t.rows]
                blocks.append(dict(t='tbl', h=rows[0], r=rows[1:]))
    if blocks is not None: close_groups()

    for s in sections:
        m = re.match(r'CHƯƠNG\s+(\d)', s['title'])
        s['id'] = 'c' + m.group(1) if m else 'intro'
        s['short'] = ('Chương ' + m.group(1)) if m else 'Lời nói đầu'
        s['name'] = NAMES[s['id']]
    return dict(hero=hero, sections=sections)

def source_texts(path):
    """Danh sách chuỗi chữ của file Word (theo thứ tự), dùng để kiểm tra đủ nội dung."""
    d = docx.Document(path); out = []; front = True
    for el in d.element.body.iterchildren():
        if el.tag == qn('w:p'):
            p = Paragraph(el, d)
            if p.style.name == 'Heading 1': front = False
            if front: continue
            if p.text.strip(): out.append(p.text)
        elif el.tag == qn('w:tbl') and not front:
            for r in Table(el, d).rows:
                for c in r.cells: out.append('\n'.join(p.text for p in c.paragraphs if p.text.strip()))
    return out

def data_texts(data):
    out = []
    for s in data['sections']:
        out.append(s['title'])
        for b in s['blocks']:
            t = b['t']
            if t in ('h2', 'h3', 'p', 'call'): out.append(b['x'])
            elif t == 'ul': out.extend(b['i'])
            elif t == 'pre': out.extend(b['x'].split('\n'))
            elif t == 'tbl':
                out.extend(b['h']);
                for r in b['r']: out.extend(r)
    return [unescape(re.sub(r'<br>', '\n', re.sub(r'</?[bi]>', '', x))) for x in out]

def squash(lst): return re.sub(r'\s+', '', ''.join(lst))

if __name__ == '__main__':
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    src = args[0] if args else SRC_DEFAULT
    data = parse(src)
    if '--verify' in sys.argv:
        a, b = squash(source_texts(src)), squash(data_texts(data))
        print('Số ký tự (bỏ khoảng trắng): Word =', len(a), '| dữ liệu =', len(b), '| GIỐNG HỆT' if a == b else '| KHÁC!')
        sys.exit(0 if a == b else 1)
    os.makedirs(os.path.join(ROOT, 'data', 'json'), exist_ok=True)
    json.dump(data, open(os.path.join(ROOT, 'data', 'json', 'handbook.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    with open(os.path.join(ROOT, 'data', 'handbook.js'), 'w', encoding='utf-8') as f:
        f.write('/* Cẩm nang kiến thức Mạng máy tính (nguyên văn từ 01_CAM_NANG_KIEN_THUC_MANG_MAY_TINH.docx) — tự sinh bởi tools/parse_handbook.py */\n')
        f.write('window.MMT_HANDBOOK = ' + json.dumps(data, ensure_ascii=False, indent=1) + ';\n')
    from collections import Counter
    for s in data['sections']:
        c = Counter(b['t'] for b in s['blocks']); print(s['id'], s['short'], '|', s['name'], '|', dict(c))
